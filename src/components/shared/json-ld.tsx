/** Structured data for search engines. Browsers never execute application/ld+json. */
export function JsonLd({ data }: { readonly data: readonly object[] }) {
  return (
    <>
      {data.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          // "<" is escaped so content can never close the script element early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
