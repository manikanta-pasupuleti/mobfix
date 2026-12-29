import { getServiceImage } from './service-image';

describe('getServiceImage', () => {
  it('uses a matching local illustration when a service has no image URL', () => {
    expect(getServiceImage({ category: 'Screen', serviceName: 'iPhone Screen Repair' }))
      .toBe('assets/images/screen-replacement.svg');
  });

  it('uses a category-specific local illustration when a remote image fails', () => {
    expect(getServiceImage({
      category: 'Battery',
      imageUrl: 'https://example.invalid/battery.jpg',
    }, true)).toBe('assets/images/battery-replacement.svg');
  });

  it('uses the diagnostics illustration for diagnostic services', () => {
    expect(getServiceImage({ category: 'Other', serviceName: 'Free Device Diagnostics' }))
      .toBe('assets/images/device-diagnostics.svg');
  });
});
