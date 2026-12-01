// Shows a simple placeholder for the About page.
export default function AboutPage() {
  return <main className="bg-paper px-[max(10vw,32px)] py-[100px] max-[760px]:px-[26px] max-[760px]:py-[68px]">
    <p className="eyebrow">About</p>
    <h1 className="font-serif text-[clamp(44px,6vw,68px)]">About Northline</h1>
    <p className="max-w-[580px] text-[15px] text-muted">More about our team and approach is coming soon.</p>
  </main>;
}
