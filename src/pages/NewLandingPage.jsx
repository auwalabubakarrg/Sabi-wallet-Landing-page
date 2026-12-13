import Hero from "../components/landing/Hero";
import BalanceFlip from "../components/landing/BalanceFlip";
import FeatureSection from "../components/landing/FeatureSection";
import SeedBackup from "../components/landing/SeedBackup";
import SelfCustody from "../components/landing/SelfCustody";
import Showcase from "../components/landing/Showcase";
import FinalCta from "../components/landing/FinalCta";
import Faq from "../components/landing/Faq";
import PhoneFrame from "../components/phone/PhoneFrame";
import FeaturePhone from "../components/phone/FeaturePhone";
import { BillsScreen, EcashScreen, LightningScreen } from "../components/phone/screens";
import { IconBolt, IconCheck, IconCoin } from "../components/icons";
import "../components/landing/landing.css";

const FloatCard = ({ className, tone, icon, title, sub }) => (
  <div className={`float-card ${className}`}>
    <span className={`float-card__icon tone-${tone}`}>{icon}</span>
    <div>
      <strong>{title}</strong>
      <span>{sub}</span>
    </div>
  </div>
);

const NewLandingPage = () => (
  <main className="landing">
    <Hero />
    <BalanceFlip />

    <FeatureSection
      index="01"
      eyebrow="Lightning payments"
      title={["Pay anyone", "in a second."]}
      body="Lightning payments settle in seconds and cost a few sats. Scan a QR code, paste an invoice or send to a Lightning address."
      points={["Settles in seconds, not days", "Network fees of a few sats", "QR codes, invoices and Lightning addresses"]}
      visual={
        <>
          <PhoneFrame label="Lightning payment sent confirmation">
            <LightningScreen />
          </PhoneFrame>
          <FloatCard className="feature__float feature__float--tl" tone="orange" icon={<IconBolt />} title="Settled in 0.8s" sub="Fee: 2 sats" />
        </>
      }
    />

    <SeedBackup />



    <FeatureSection
      index="02"
      eyebrow="VTU & Bills"
      title={["Airtime. Data.", "Power. Paid", "in sats."]}
      body="Top up any network and pay electricity and TV bills straight from your Bitcoin balance, without converting first."
      points={["MTN, Airtel, Glo and 9mobile", "Electricity and cable TV", "Priced in Naira, paid in sats"]}
      reverse
      visual={
        <>
          <PhoneFrame label="Airtime purchase screen">
            <BillsScreen />
          </PhoneFrame>
          <FloatCard className="feature__float feature__float--br" tone="green" icon={<IconCheck />} title="Airtime delivered" sub="MTN · ₦2,000" />
        </>
      }
    />

    <FeatureSection
      index="03"
      id="ecash"
      eyebrow="Ecash"
      badge="Beta"
      title={["Ecash for", "small, private", "payments."]}
      body="Ecash (Cashu) tokens move instantly and privately, for everyday amounts. They are issued by independent mints such as Minibits, Kashu and cashu.chat. You choose which mints to use and which one is your default."
      points={[
        "Blind signatures keep your payments private from the mint",
        "Pick your mints, see each one's status and balance",
        "Mints hold the bitcoin behind your ecash, so keep amounts small and spread them out",
      ]}
      tone="green"
      visual={
        <>
          <PhoneFrame label="Ecash screen with the mint picker open">
            <EcashScreen />
          </PhoneFrame>
          <FloatCard className="feature__float feature__float--tl" tone="neutral" icon={<IconCoin />} title="3 mints online" sub="Default: Minibits" />
        </>
      }
    />

    <FeatureSection
      index="04"
      eyebrow="USSD access"
      badge="Coming soon"
      reverse
      title={["No data?", "No problem."]}
      body="USSD access is on the way. Check your balance, send sats and buy airtime from any phone, even without an internet connection."
      points={["Works on feature phones", "No internet connection needed", "The same wallet, everywhere"]}
      visual={<FeaturePhone />}
    />

    <SelfCustody />
    <Showcase />
    <Faq />
    <FinalCta />
  </main>
);

export default NewLandingPage;
