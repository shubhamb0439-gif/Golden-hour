import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor() {
    const supabaseUrl = 'https://wglzcktwjmpmjhxdfkhx.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndnbHpja3R3am1wbWpoeGRma2h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExOTcyMDYsImV4cCI6MjA3Njc3MzIwNn0.njJrXrqlY1fg_zI2sJbrJGCQoW8ppWgZBvm09iKY56Q';

    this.supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: typeof window !== 'undefined' ? window.localStorage : undefined
      }
    });

    this.supabase.auth.onAuthStateChange((event, session) => {
      (async () => {
        this.currentUserSubject.next(session?.user ?? null);
      })();
    });

    this.initUser();
  }

  private async initUser() {
    const { data: { user } } = await this.supabase.auth.getUser();
    this.currentUserSubject.next(user);
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  async signUp(email: string, password: string, fullName: string) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });

    if (data.user && !error) {
      await this.createProfile(data.user.id, email, fullName);
    }

    return { data, error };
  }

  async signIn(email: string, password: string) {
    return await this.supabase.auth.signInWithPassword({
      email,
      password
    });
  }

  async signOut() {
    return await this.supabase.auth.signOut();
  }

  async createProfile(userId: string, email: string, fullName: string) {
    return await this.supabase
      .from('profiles')
      .insert({
        id: userId,
        email,
        full_name: fullName
      });
  }

  async getProfile(userId: string) {
    return await this.supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();
  }

  async updateProfile(userId: string, updates: any) {
    return await this.supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId);
  }

  async uploadReport(userId: string, file: File) {
    const fileName = `${userId}/${Date.now()}_${file.name}`;
    const { data: uploadData, error: uploadError } = await this.supabase.storage
      .from('reports')
      .upload(fileName, file);

    if (uploadError) return { data: null, error: uploadError };

    const { data: reportData, error: reportError } = await this.supabase
      .from('reports')
      .insert({
        user_id: userId,
        file_name: file.name,
        file_url: fileName,
        analysis_status: 'pending'
      })
      .select()
      .single();

    return { data: reportData, error: reportError };
  }

  async getReports(userId: string) {
    return await this.supabase
      .from('reports')
      .select('*')
      .eq('user_id', userId)
      .order('upload_date', { ascending: false });
  }

  async getVitals(userId: string, limit = 10) {
    return await this.supabase
      .from('vitals')
      .select('*')
      .eq('user_id', userId)
      .order('recorded_date', { ascending: false })
      .limit(limit);
  }

  async insertVitals(vitalsData: any) {
    return await this.supabase
      .from('vitals')
      .insert(vitalsData);
  }

  async getRecommendations(userId: string) {
    return await this.supabase
      .from('recommendations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
  }

  async insertRecommendations(recommendations: any[]) {
    return await this.supabase
      .from('recommendations')
      .insert(recommendations);
  }

  async getLifestyleTracking(userId: string, days = 7) {
    return await this.supabase
      .from('lifestyle_tracking')
      .select('*')
      .eq('user_id', userId)
      .order('tracking_date', { ascending: false })
      .limit(days);
  }

  async upsertLifestyleTracking(data: any) {
    return await this.supabase
      .from('lifestyle_tracking')
      .upsert(data);
  }

  async createEmergencyEvent(userId: string, data: any) {
    return await this.supabase
      .from('emergency_events')
      .insert({
        user_id: userId,
        ...data
      });
  }

  async updateReport(reportId: string, updates: any) {
    const result = await this.supabase
      .from('reports')
      .update(updates)
      .eq('id', reportId);

    if (updates.analysis_status === 'completed') {
      const { data: report } = await this.supabase
        .from('reports')
        .select('user_id')
        .eq('id', reportId)
        .maybeSingle();

      if (report) {
        await this.supabase
          .from('profiles')
          .update({ has_uploaded_report: true })
          .eq('id', report.user_id);
      }
    }

    return result;
  }

  async checkIfUserHasUploadedReport(userId: string): Promise<boolean> {
    const { data } = await this.supabase
      .from('profiles')
      .select('has_uploaded_report')
      .eq('id', userId)
      .maybeSingle();

    return data?.has_uploaded_report || false;
  }
}
