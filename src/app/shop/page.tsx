import type { Metadata } from "next";
import Link from "next/link";
import { shop } from "@/data/game.json";

export const metadata: Metadata = {
  title: "Anime Zero Shop: Roblox game pass prices and Lucky Spin odds",
  description: "Compare all five Anime Zero passes in Robux. See what Instant Spins skips and how 2X Lucky Charm changes Mythic, Arcane and LYTH odds.",
  alternates: { canonical: "/shop/" },
};

export default function ShopPage() {
  return (
    <article className="mx-auto w-full max-w-6xl px-5 pb-16">
      <nav className="pt-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Shop
      </nav>
      <header className="pt-6 pb-8">
        <p className="tag">Roblox passes · checked {shop.checked}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Anime Zero Shop</h1>
        <p className="mt-4 max-w-[64ch]">The Anime Zero shop lists five Roblox passes from 149 to 899 Robux. Pick Instant Spins for shorter waits or 2X Lucky Charm for better Lucky Spin odds.</p>
      </header>
      <table className="w-full text-left text-sm">
        <thead><tr><th className="pr-4">Pass</th><th className="pr-4">Robux</th><th>What you get</th></tr></thead>
        <tbody>{shop.passes.map(pass => (
          <tr key={pass.name} className="border-t">
            <th scope="row" className="py-4 pr-4">{pass.name}</th>
            <td className="pr-4">{pass.price}</td><td>{pass.details}</td>
          </tr>
        ))}</tbody>
      </table>
      <div className="max-w-[64ch] space-y-4 pt-5">
        <p>VIP+ costs 400 Robux more than VIP. Check the perks in-game before paying the difference.</p>
        <h2 className="text-xl font-semibold">Does 2X Lucky Charm double your odds?</h2>
        <p>No. The pass says “2X luck,” but the listed chances rise by less than double.</p>
        <p>{shop.luckySpinOdds}</p>
        <p>If you only want faster <Link className="underline" href="/traits/">trait rerolls</Link>, use the Instant switch after buying Instant Spins. You can turn it off anytime.</p>
        <p className="text-sm text-muted-foreground">Source: <a className="underline" href={shop.source}>Roblox game pass listings</a> for <Link className="underline" href="/game/">Anime Zero</Link>. These are base prices. Check your purchase prompt for the final price.</p>
      </div>
    </article>
  );
}
