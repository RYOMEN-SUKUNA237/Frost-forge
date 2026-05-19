import { createClient } from "@supabase/supabase-js";
import { readFileSync, readdirSync } from "fs";
import { config } from "dotenv";
import path from "path";

config();

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!; // Must use service role to create buckets
const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  const bucketName = "frost-forge-assets";
  
  console.log("Checking bucket...");
  const { data: buckets } = await supabase.storage.listBuckets();
  const bucketExists = buckets?.find((b) => b.name === bucketName);
  
  if (!bucketExists) {
    console.log("Creating bucket...");
    await supabase.storage.createBucket(bucketName, {
      public: true,
      allowedMimeTypes: ["image/png", "image/jpeg", "image/webp"],
    });
  } else {
    console.log("Bucket already exists. Updating to public just in case...");
    await supabase.storage.updateBucket(bucketName, {
      public: true,
    });
  }

  const imagesDir = path.join(process.cwd(), "public/images");
  const files = readdirSync(imagesDir);

  for (const file of files) {
    if (!file.endsWith(".png") && !file.endsWith(".jpg")) continue;
    console.log(`Uploading ${file}...`);
    const filePath = path.join(imagesDir, file);
    const fileBuffer = readFileSync(filePath);
    
    const { data, error } = await supabase.storage.from(bucketName).upload(`images/${file}`, fileBuffer, {
      upsert: true,
      contentType: file.endsWith(".png") ? "image/png" : "image/jpeg",
    });

    if (error) {
      console.error(`Failed to upload ${file}:`, error);
    } else {
      const { data: publicUrl } = supabase.storage.from(bucketName).getPublicUrl(`images/${file}`);
      console.log(`Uploaded: ${publicUrl.publicUrl}`);
    }
  }
}

run();
