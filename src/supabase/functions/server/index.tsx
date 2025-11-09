import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client with service role for storage operations
const supabaseAdmin = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Initialize bucket for doodle images
const BUCKET_NAME = 'make-0bd7786b-doodles';
async function initializeBucket() {
  const { data: buckets } = await supabaseAdmin.storage.listBuckets();
  const bucketExists = buckets?.some(bucket => bucket.name === BUCKET_NAME);
  if (!bucketExists) {
    await supabaseAdmin.storage.createBucket(BUCKET_NAME, {
      public: false,
      fileSizeLimit: 5242880, // 5MB limit
    });
    console.log(`Created bucket: ${BUCKET_NAME}`);
  }
}
initializeBucket();

// Health check endpoint
app.get("/make-server-0bd7786b/health", (c) => {
  return c.json({ status: "ok" });
});

// Auth endpoints
app.post("/make-server-0bd7786b/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role: 'editor' },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.log(`Signup error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }
    
    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log(`Signup exception: ${error}`);
    return c.json({ error: 'Failed to create account' }, 500);
  }
});

app.post("/make-server-0bd7786b/auth/signin", async (c) => {
  try {
    const { email, password } = await c.req.json();
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    );
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      console.log(`Sign in error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }
    
    return c.json({ 
      success: true, 
      session: data.session,
      user: data.user 
    });
  } catch (error) {
    console.log(`Sign in exception: ${error}`);
    return c.json({ error: 'Failed to sign in' }, 500);
  }
});

// Get all doodles for a specific month
app.get("/make-server-0bd7786b/doodles/:monthKey", async (c) => {
  try {
    const monthKey = c.req.param('monthKey');
    const doodles = await kv.getByPrefix(`doodle:${monthKey}:`);
    
    // Group by day
    const doodlesByDay: Record<number, any[]> = {};
    for (const doodle of doodles) {
      if (doodle && typeof doodle === 'object' && 'day' in doodle) {
        const day = doodle.day as number;
        if (!doodlesByDay[day]) {
          doodlesByDay[day] = [];
        }
        doodlesByDay[day].push(doodle);
      }
    }
    
    return c.json({ doodlesByDay });
  } catch (error) {
    console.log(`Error fetching doodles for month: ${error}`);
    return c.json({ error: 'Failed to fetch doodles' }, 500);
  }
});

// Add a new doodle (requires authentication)
app.post("/make-server-0bd7786b/doodles", async (c) => {
  try {
    // Check authentication
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - Login required to add doodles' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);
    if (!user || authError) {
      console.log(`Auth error while adding doodle: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid session' }, 401);
    }
    
    const { monthKey, day, title, imageData } = await c.req.json();
    
    if (!monthKey || !day || !imageData) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    // Upload image to storage
    const doodleId = `${monthKey}-${day}-${Date.now()}`;
    const fileName = `${doodleId}.png`;
    
    // Convert base64 to blob
    const base64Data = imageData.split(',')[1];
    const binaryData = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
    
    const { error: uploadError } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .upload(fileName, binaryData, {
        contentType: 'image/png',
        upsert: false,
      });
    
    if (uploadError) {
      console.log(`Image upload error: ${uploadError.message}`);
      return c.json({ error: 'Failed to upload image' }, 500);
    }
    
    // Create signed URL (valid for 1 year)
    const { data: urlData } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .createSignedUrl(fileName, 31536000); // 1 year
    
    if (!urlData) {
      return c.json({ error: 'Failed to generate image URL' }, 500);
    }
    
    // Store doodle metadata
    const doodle = {
      id: doodleId,
      monthKey,
      day,
      title: title || undefined,
      imageUrl: urlData.signedUrl,
      fileName,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
    };
    
    await kv.set(`doodle:${monthKey}:${doodleId}`, doodle);
    
    return c.json({ success: true, doodle });
  } catch (error) {
    console.log(`Error adding doodle: ${error}`);
    return c.json({ error: 'Failed to add doodle' }, 500);
  }
});

// Delete a doodle (requires authentication)
app.delete("/make-server-0bd7786b/doodles/:id", async (c) => {
  try {
    // Check authentication
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - Login required to delete doodles' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);
    if (!user || authError) {
      console.log(`Auth error while deleting doodle: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid session' }, 401);
    }
    
    const doodleId = c.req.param('id');
    
    // Find the doodle
    const doodles = await kv.getByPrefix(`doodle:`);
    const doodle = doodles.find((d: any) => d?.id === doodleId);
    
    if (!doodle) {
      return c.json({ error: 'Doodle not found' }, 404);
    }
    
    // Delete from storage
    if (doodle.fileName) {
      const { error: deleteError } = await supabaseAdmin.storage
        .from(BUCKET_NAME)
        .remove([doodle.fileName]);
      
      if (deleteError) {
        console.log(`Storage delete error: ${deleteError.message}`);
      }
    }
    
    // Delete from KV store
    await kv.del(`doodle:${doodle.monthKey}:${doodleId}`);
    
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting doodle: ${error}`);
    return c.json({ error: 'Failed to delete doodle' }, 500);
  }
});

Deno.serve(app.fetch);
