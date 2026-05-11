import { GoogleAnalytics } from "./GoogleAnalytics";
import { MetaPixel } from "./MetaPixel";

type Props = {
  children: React.ReactNode;
};

export function AnalyticsProvider({ children }: Props) {
  return (
    <>
      <MetaPixel />
      <GoogleAnalytics />
      {children}
    </>
  );
}
