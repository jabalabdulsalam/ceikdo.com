function MarqueeList({ items, hidden = false }) {
  return (
    <ul className='flex shrink-0 items-center' aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className='flex items-center'>
          <span className='px-6 text-lg font-semibold uppercase'>{item}</span>
          <span aria-hidden='true'>✦</span>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee({ items }) {
  return (
    <div className='overflow-hidden border-y-2 border-ink bg-canary py-3 text-ink'>
      <div className='marquee-track flex w-max'>
        {[0, 1, 2, 3].map((copy) => (
          <MarqueeList key={copy} items={items} hidden={copy > 0} />
        ))}
      </div>
    </div>
  );
}
