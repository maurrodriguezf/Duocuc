import { Injectable } from '@angular/core';

export interface EventItem {
  id: string;
  title: string;
  note?: string;
  description?: string;
  capacity?: number;
  reserved?: number;
}

@Injectable({ providedIn: 'root' })
export class EventService {
  private storageKey = 'miapp_events_v1';
  private events: EventItem[] = [];

  constructor() {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      try {
        this.events = JSON.parse(raw) as EventItem[];
      } catch {
        this.seed();
      }
    } else {
      this.seed();
    }
  }

  private seed() {
    this.events = [
      { id: '1', title: 'Yoga al amanecer', note: 'Parque Central · 8:00', description: 'Clase abierta de yoga al aire libre.', capacity: 20, reserved: 5 },
      { id: '2', title: 'Salida en bici', note: 'Ruta costa · 10:00', description: 'Paseo en bicicleta por la costa, nivel medio.', capacity: 30, reserved: 12 },
      { id: '3', title: 'Partido 5-a-side', note: 'Cancha Norte · 19:00', description: 'Partido amistoso. Trae tus zapatos.', capacity: 10, reserved: 8 }
    ];
    this.save();
  }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.events));
  }

  list() {
    return [...this.events];
  }

  getById(id: string) {
    return this.events.find(e => e.id === id) || null;
  }

  reserve(eventId: string, qty: number) {
    const ev = this.getById(eventId);
    if (!ev) return { success: false, message: 'Evento no encontrado' };
    const available = (ev.capacity || 0) - (ev.reserved || 0);
    if (qty > available) return { success: false, message: 'No hay suficientes cupos' };
    ev.reserved = (ev.reserved || 0) + qty;
    this.save();
    return { success: true, event: ev };
  }

  // helper to reset seed (useful for tests)
  resetToSeed() {
    this.seed();
  }
}
