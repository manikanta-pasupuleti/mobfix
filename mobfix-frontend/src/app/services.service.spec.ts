import { normalizeServicesResponse } from './services.service';

describe('normalizeServicesResponse', () => {
  it('accepts a plain service array', () => {
    const services = [{ _id: 'service-1' }];
    expect(normalizeServicesResponse(services)).toEqual(services);
  });

  it('unwraps the paginated API response', () => {
    const services = [{ _id: 'service-1' }];
    expect(normalizeServicesResponse({ data: services, pagination: { total: 1 } })).toEqual(services);
  });

  it('returns an empty array for an invalid response', () => {
    expect(normalizeServicesResponse({ data: null })).toEqual([]);
  });
});
