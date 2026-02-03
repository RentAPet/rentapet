-- Create storage bucket for pet photos (public read, authenticated upload)
-- Run in Supabase SQL Editor if migration fails (bucket may need to be created via Dashboard)
INSERT INTO storage.buckets (id, name, public)
VALUES ('pet-photos', 'pet-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload to their own pet folders
-- Path format: {owner_id}/{pet_id}/{filename}
CREATE POLICY "Owners can upload pet photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'pet-photos' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Owners can update/delete their own pet photos
CREATE POLICY "Owners can update pet photos"
ON storage.objects FOR UPDATE
TO authenticated
USING ((storage.foldername(name))[1] = auth.uid()::text)
WITH CHECK (bucket_id = 'pet-photos');

CREATE POLICY "Owners can delete pet photos"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'pet-photos' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Public read (bucket is public, but explicit select policy for RLS)
CREATE POLICY "Anyone can view pet photos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'pet-photos');
