import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';

// Exercise 1: one server's data. This interface is used by the parent too.
export interface ServerData {
  name: string;
  online: boolean;
}

@Component({
  selector: 'app-server-item',
  imports: [NgClass],
  templateUrl: './server-item.html',
  styleUrl: './server-item.css',
})
export class ServerItem {
  // Parent -> child: read the server with server().
  server = input.required<ServerData>();

  // Child -> parent: only report that buttons were clicked.
  toggle = output<void>();
  remove = output<void>();
}
