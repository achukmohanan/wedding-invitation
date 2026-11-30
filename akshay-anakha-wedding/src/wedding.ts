export const events = [
  {
    title: 'Wedding ceremony', date: 'Sunday, 6 December 2026',
    time: '11:25 AM – 12:10 PM IST', venue: 'Madhurans Event Centre', area: 'Kayaloram Road, Varanad, Cherthala', destination: '9.6980034,76.3592576',
    note: 'Muhurtham followed by lunch.', start: '20261206T055500Z', end: '20261206T064000Z',
  },
  {
    title: 'Wedding reception', date: 'Monday, 7 December 2026',
    time: '6:00 PM – 9:00 PM IST', venue: 'St. Antony’s Church Auditorium', area: 'Olassa, Kottayam', destination: 'St. Antony’s Church Auditorium, Olassa, Kottayam',
    note: '', start: '20261207T123000Z', end: '20261207T153000Z',
  },
]
export const weddingStart = Date.parse('2026-12-06T11:25:00+05:30')
export const maps = (event: typeof events[number]) =>
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(event.destination)
export const media = Object.keys(import.meta.glob('/public/media/*')).map(path => path.replace('/public', ''))
export const findMedia = (name: string) => media.find(path => path.split('/').pop()?.split('.').slice(0,-1).join('.') === name)
// export function calendar() {
//   const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z')
//   const contents = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Akshay and Anakha//Wedding//EN', ...events.flatMap((event, index) => [
//     'BEGIN:VEVENT', 'UID:akshay-anakha-2026-' + index + '@wedding', 'DTSTAMP:' + stamp,
//     'DTSTART:' + event.start, 'DTEND:' + event.end,
//     'SUMMARY:Akshay & Anakha — ' + event.title, 'LOCATION:' + event.venue + '\\, ' + event.area.replaceAll(',', '\\,'),
//     'END:VEVENT',
//   ]), 'END:VCALENDAR', ''].join('\r\n')
//   const url = URL.createObjectURL(new Blob([contents], {type:'text/calendar;charset=utf-8'}))
//   const link = document.createElement('a')
//   link.href = url
//   link.download = 'akshay-and-anakha.ics'
//   document.body.append(link)
//   link.click()
//   link.remove()
//   window.setTimeout(() => URL.revokeObjectURL(url), 1000)
// }
