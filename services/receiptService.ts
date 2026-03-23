import { supabase } from '../lib/supabase';
import * as FileSystem from 'expo-file-system';
import { decode } from 'base64-arraybuffer';

export const uploadReceipt = async (uri: string, amount: number, staffId: string) => {
  try {
    // 1. Read file as base64
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    // 2. Upload to Supabase Storage
    const fileName = `${staffId}/${Date.now()}.jpg`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('receipts')
      .upload(fileName, decode(base64), {
        contentType: 'image/jpeg',
      });

    if (uploadError) throw uploadError;

    // 3. Get Public URL
    const { data: { publicUrl } } = supabase.storage
      .from('receipts')
      .getPublicUrl(fileName);

    // 4. Save metadata to database
    const { data, error } = await supabase.from('receipts').insert({
      staff_id: staffId,
      amount: amount,
      image_url: publicUrl,
      scanned_at: new Date().toISOString(),
      status: 'pending',
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error uploading receipt:', error);
    throw error;
  }
};
