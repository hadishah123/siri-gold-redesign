export default function OffersSection() {
  return (
    <section className="rounded-[30px] bg-linear-to-r from-yellow-500 to-amber-600 p-8 text-white">
      <p className="text-sm uppercase">
        Limited Offer
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        Flat 15% OFF
      </h2>

      <p className="mt-3">
        On making charges for selected jewellery.
      </p>

      <button className="mt-6 rounded-xl bg-white px-5 py-3 font-semibold text-black">
        Explore Offers
      </button>
    </section>
  );
}