const set = (dir, n) => Array.from({ length: n }, (_, i) => `/screens/${dir}/images/image_${i + 1}.png`);
export const homes = [...set("home_page", 5).slice(1), ...set("owner_dashboard", 3)];
export const vehicles = { TEMPO: set("shifting_transport", 3)[0], PICKUP: set("shifting_transport", 3)[1], LARGE_PICKUP: set("shifting_transport", 3)[2] };
export const blog = set("housing_blog", 4);
export const people = set("roommate_finder", 6);
export const movers = set("mover_dashboard", 2);
export const chat = set("messages", 1);
export const pick = (list, id = "") => list[parseInt(id.slice(-4) || "0", 16) % list.length];
export function Strip({ images, label }) {
  return <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">{images.map((s) => <img key={s} src={s} alt={label} loading="lazy" className="w-full aspect-square object-cover rounded-md" />)}</div>;
}
