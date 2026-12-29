import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServerData, ServerItem } from '../server-item/server-item';

@Component({
  selector: 'app-server-list',
  imports: [FormsModule, ServerItem],
  templateUrl: './server-list.html',
  styleUrl: './server-list.css',
})
export class ServerList {
  // The parent owns the list and changes it when a child emits an event.
  servers = signal<ServerData[]>([
    { name: 'Web Server', online: true },
    { name: 'Database', online: false },
  ]);

  newServerName = signal('');

  // Bonus: a derived value that recalculates when the servers signal changes.
  onlineCount = computed(() => this.servers().filter((s) => s.online).length);

  addServer(): void {
    const name = this.newServerName().trim();
    if (!name) return;
    this.servers.update((list) => [...list, { name, online: false }]);
    this.newServerName.set('');
  }

  onToggle(index: number): void {
    this.servers.update((list) =>
      list.map((s, i) => (i === index ? { ...s, online: !s.online } : s)),
    );
  }

  onRemove(index: number): void {
    this.servers.update((list) => list.filter((_, i) => i !== index));
  }
}
