export interface ServiceImageInfo {
  category?: string;
  imageUrl?: string;
  serviceName?: string;
}

export function getServiceImage(service: ServiceImageInfo, useFallback = false): string {
  if (!useFallback && service.imageUrl) return service.imageUrl;

  const name = (service.serviceName || '').toLowerCase();
  if (name.includes('diagnostic')) return 'assets/images/device-diagnostics.svg';
  if (name.includes('water')) return 'assets/images/water-damage-repair.svg';
  if (name.includes('back glass')) return 'assets/images/back-glass-replacement.svg';
  if (name.includes('microphone')) return 'assets/images/microphone-repair.svg';
  if (name.includes('speaker')) return 'assets/images/speaker-repair.svg';
  if (name.includes('button') || name.includes('keyboard')) return 'assets/images/button-replacement.svg';

  switch ((service.category || '').toLowerCase()) {
    case 'screen':
      return 'assets/images/screen-replacement.svg';
    case 'battery':
      return 'assets/images/battery-replacement.svg';
    case 'camera':
      return 'assets/images/camera-repair.svg';
    case 'charging':
      return 'assets/images/charging-port-repair.svg';
    case 'audio':
      return 'assets/images/speaker-repair.svg';
    case 'software':
    case 'data':
    case 'web':
      return 'assets/images/software-issues.svg';
    case 'hardware':
      return 'assets/images/button-replacement.svg';
    case 'other':
      return 'assets/images/device-diagnostics.svg';
    default:
      return 'assets/images/placeholder.svg';
  }
}
