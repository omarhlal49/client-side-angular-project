import { TestBed } from '@angular/core/testing';
import { ServerItem } from './server-item';

describe('ServerItem', () => {
  it('creates with a supplied server', async () => {
    const fixture = TestBed.createComponent(ServerItem);
    fixture.componentRef.setInput('server', { name: 'Web Server', online: true });
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Web Server');
  });
});
