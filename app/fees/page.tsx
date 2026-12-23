import { createMetadata } from "@/lib/metadata";
import { commitments, feeSchedule, formatDate, site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { RegulatorBadges } from "@/components/ui/RegulatorBadges";

export const metadata = createMetadata({
  title: "Fees and charges",
  description: "Every NIMCOS MFB fee in one table: accounts, transfers, stamp duty, bills and statements.",
  path: "/fees",
});

export default function FeesPage() {
  return (
    <>
      <PageHero
        eyebrow="Fees and charges"
        title="What we charge, in full."
        description={`Last updated: ${formatDate(site.lastUpdated.fees)}`}
      />
      <section className="py-16 lg:py-24">
        <Container>
          <div className="max-w-3xl">
            <table className="w-full border-collapse text-left text-body">
              <thead>
                <tr className="border-b border-line font-mono text-caption tracking-[0.16em] text-muted uppercase">
                  <th scope="col" className="py-3 pr-6 font-medium">
                    Service
                  </th>
                  <th scope="col" className="w-[38%] py-3 font-medium">
                    Fee
                  </th>
                </tr>
              </thead>
              <tbody>
                {feeSchedule.map((row) => (
                  <tr key={row.service} className="border-b border-line align-baseline">
                    <th scope="row" className="py-4 pr-6 font-normal text-text">
                      {row.service}
                      {row.interbank && !site.features.interbankTransfers && (
                        <span className="ml-3 inline-block rounded-full bg-surface px-2.5 py-0.5 text-caption font-semibold whitespace-nowrap text-gold-text">
                          Coming soon
                        </span>
                      )}
                    </th>
                    <td className="py-4 font-semibold text-text">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 text-body text-muted">
              We&rsquo;ll tell you about any change to our fees at least {commitments.changeNotice} before it applies.
            </p>
            <RegulatorBadges variant="inline" className="mt-12" />
          </div>
        </Container>
      </section>
    </>
  );
}
