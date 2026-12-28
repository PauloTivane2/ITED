// Keep the embedded pin and all directions links on the same destination.
export const headquarters = '-19.828231161178618,34.875663366344746';

export function directions(destination = headquarters, mode?: 'walking' | 'driving') {
  // Let Maps resolve the origin on the visitor's device, including for shared links.
  const params = new URLSearchParams({ api: '1', destination });
  if (mode) params.set('travelmode', mode);
  return 'https://www.google.com/maps/dir/?' + params.toString();
}

export const sedeMap = 'https://maps.google.com/maps?q=' + headquarters + '&z=17&output=embed';
