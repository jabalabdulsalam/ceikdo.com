function MarqueeList({ items, hidden = false }) {
  return (
    <ul className='flex shrink-0 items-center' aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className='flex items-center'>
          <span className='px-5 text-sm uppercase text-ink'>{item}</span>
          <span aria-hidden='true' className='text-xs'>✦</span>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee({ items }) {
  return (
    <div className='card overflow-hidden py-4'>
      <div className='marquee-track flex w-max'>
        {[0, 1, 2, 3].map((copy) => (
          <MarqueeList key={copy} items={items} hidden={copy > 0} />
        ))}
      </div>
    </div>
  );
}
