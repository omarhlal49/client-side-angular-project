import { TestBed } from '@angular/core/testing';
import { ServerList } from './server-list';

describe('ServerList', () => {
  it('adds, toggles and removes servers', () => {
    const component = TestBed.runInInjectionContext(() => new ServerList());
    expect(component.servers().length).toBe(2);
    component.newServerName.set('Test');
    component.addServer();
    expect(component.servers()[2]).toEqual({ name: 'Test', online: false });
    component.onToggle(2);
    expect(component.servers()[2].online).toBe(true);
    component.onRemove(2);
    expect(component.servers().length).toBe(2);
  });
});
