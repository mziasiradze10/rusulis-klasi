const months = ['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'];
export function fmt(d: Date): string {
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]}, ${d.getUTCFullYear()}`;
}
export const catKey: Record<string, string> = { hw: 't1', news: 't2', gal: 't3', proj: 't4' };
export const catLabel: Record<string, string> = { hw: 'საშინაო დავალება', news: 'სიახლეები', gal: 'ფოტოგალერეა', proj: 'მოსწავლეთა პროექტი' };
export const typeKey: Record<string, string> = { plan: 's_plan', ppt: 's_ppt', ws: 's_ws', meth: 's_meth' };
export const typeLabel: Record<string, string> = { plan: 'გაკვეთილის გეგმა', ppt: 'პრეზენტაცია', ws: 'სამუშაო ფურცელი', meth: 'მეთოდური ნაშრომი' };
