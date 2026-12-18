const prices = [
  { type: "2BHK + 2T", area: "1162 Sqft - 1172 Sqft", range: "Rs.65 L Onwards" },
  { type: "3BHK + 2T", area: "1406 Sqft - 1679 Sqft", range: "Rs. 80 L to Rs. 92 L" },
];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-white section-space">
      <div className="shell" data-reveal>
        <h2 className="sr-only" id="pricing-title">Apartment pricing</h2>
        <div className="price-banner flex items-center justify-center bg-gold-panel text-paper">
          <s>Market Price: Rs.6000/Sqft</s>
          <strong>Casagrand Price: <span>Rs 5049 /Sqft</span></strong>
        </div>
        <table className="price-table w-full text-left" aria-labelledby="pricing-title">
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col">Unit Type</th>
              <th scope="col">Built up Area</th>
              <th scope="col">Price Per Sqft</th>
              <th scope="col">Price Range</th>
            </tr>
          </thead>
          <tbody>
            {prices.map(({ type, area, range }) => (
              <tr key={type}>
                <th scope="row">{type}</th>
                <td data-label="Unit Type">Apartment</td>
                <td data-label="Built up Area">{area}</td>
                <td data-label="Price Per Sqft">Rs. 5049 / Sqft</td>
                <td data-label="Price Range">{range}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
