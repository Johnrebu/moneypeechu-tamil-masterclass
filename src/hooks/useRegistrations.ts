import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export interface Registration {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  phone: string;
  investment_experience: 'beginner' | 'intermediate' | 'advanced';
  event_date: string;
  registration_status: 'registered' | 'confirmed' | 'attended';
  created_at: string;
  updated_at: string;
}

export interface CreateRegistrationData {
  full_name: string;
  email: string;
  phone: string;
  investment_experience: 'beginner' | 'intermediate' | 'advanced';
}

export function useRegistrations() {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['registrations', user?.id],
    queryFn: async () => {
      if (!user) throw new Error('User not authenticated');
      
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Registration[];
    },
    enabled: !!user,
  });
}

export function useCreateRegistration() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (data: CreateRegistrationData) => {
      if (!user) throw new Error('User not authenticated');

      // Check if user already registered for this event
      const { data: existingRegistration } = await supabase
        .from('registrations')
        .select('id')
        .eq('user_id', user.id)
        .eq('event_date', '2025-09-15')
        .single();

      if (existingRegistration) {
        throw new Error('You have already registered for this event');
      }

      const { data: registration, error } = await supabase
        .from('registrations')
        .insert({
          user_id: user.id,
          ...data,
          event_date: '2025-09-15',
        })
        .select()
        .single();

      if (error) throw error;
      return registration as Registration;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['registrations'] });
      toast({
        title: "Registration Successful!",
        description: "You have successfully registered for the Tamil Business & Investment Masterclass. Check your email for confirmation.",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error.message,
      });
    },
  });
}

export function useAllRegistrations() {
  return useQuery({
    queryKey: ['all-registrations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('registrations')
        .select(`
          *,
          profiles:user_id (
            full_name,
            role
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}