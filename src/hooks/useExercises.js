import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

let cache = null;

export function useExercises() {
  const [exercises, setExercises] = useState(cache || []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (cache) return;
    supabase
      .from('exercises')
      .select('*')
      .order('name')
      .then(({ data }) => {
        cache = data || [];
        setExercises(cache);
        setLoading(false);
      });
  }, []);

  return { exercises, loading };
}
