import { GraphicsHeader } from "@/components/GraphicsHeader";
import { GraphicsHero } from "@/components/GraphicsHero";
import { GraphicsTileGrid } from "@/components/GraphicsTileGrid";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { buildGraphicsData } from "@/site/content";
import { getMessage } from "@/site/i18n";
import { createManifest } from "@/site/manifest";
import type { GraphicsPageData, PageProps } from "@/site/types";

function GraphicsPageView({
  locale,
  data,
  messages,
  languageLinks,
}: PageProps<GraphicsPageData>) {
  const title = getMessage(messages, "graphics.title", "Promotional Graphics");
  const description = getMessage(
    messages,
    "graphics.description",
    "Bitcoin Cash logos, brand assets, merchant buttons, and promotional graphics for online services, retail, press, and other promotional use.",
  );

  return (
    <>
      <GraphicsHeader
        locale={locale}
        messages={messages}
        languageLinks={languageLinks ?? []}
      />
      <GraphicsHero title={title} description={description} />

      <div className="main-container" id="graphics-section">
        <Section
          dataSection="logos"
          id="logos"
          className="site-section--graphics"
        >
          <div className="site-section__heading">
            <h2>{getMessage(messages, "graphics.logos", "Logos")}</h2>
            <div className="site-section__subhead">
              <h3>
                {getMessage(
                  messages,
                  "graphics.download_png_svg",
                  "Download Bitcoin Cash logos in PNG and SVG",
                )}
              </h3>
              <h4>
                <a
                  href="/img/Bitcoin-Cash-Logos.zip"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getMessage(
                    messages,
                    "graphics.download_all",
                    "Download All",
                  )}
                </a>
              </h4>
            </div>
          </div>
          <GraphicsTileGrid items={data.logos} columns={4} />
        </Section>

        <Section
          dataSection="merchant"
          id="merchant"
          className="site-section--graphics"
        >
          <div className="site-section__heading">
            <h2>
              {getMessage(
                messages,
                "graphics.merchant.title",
                "Merchant Buttons",
              )}
            </h2>
            <div className="site-section__subhead">
              <h3>
                {getMessage(
                  messages,
                  "graphics.merchant.description",
                  "Show your customers that you accept Bitcoin Cash",
                )}
              </h3>
            </div>
          </div>
          <GraphicsTileGrid items={data.merchantBadges} columns={3} />
        </Section>

        <Section
          dataSection="identity"
          id="identity"
          className="site-section--graphics"
        >
          <div className="site-section__heading">
            <h2>
              {getMessage(
                messages,
                "graphics.identity.title",
                "Visual Identity",
              )}
            </h2>
            <div className="site-section__subhead">
              <h3>
                {getMessage(
                  messages,
                  "graphics.identity.description",
                  "Bitcoin Cash fonts, colors, and more.",
                )}
              </h3>
            </div>
          </div>
          <div className="identity-grid">
            <div className="identity-grid__fonts">
              <div className="font-card">
                <h3>
                  {getMessage(
                    messages,
                    "graphics.identity.font",
                    "Ubuntu Bold",
                  )}
                </h3>
                <h4 className="font-color-sample font-color-sample--bold">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890?!%
                </h4>
                <a
                  href="https://fonts.google.com/specimen/Ubuntu?selection.family=Ubuntu:700"
                  className="button button--primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getMessage(
                    messages,
                    "graphics.identity.download",
                    "Download Font",
                  )}
                </a>
              </div>
              <div className="font-card">
                <h3>
                  {getMessage(
                    messages,
                    "graphics.identity.font_italic",
                    "Ubuntu Bold Italic",
                  )}
                </h3>
                <h4 className="font-color-sample font-color-sample--italic">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890?!%
                </h4>
                <a
                  href="https://fonts.google.com/specimen/Ubuntu?selection.family=Ubuntu:700i"
                  className="button button--primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getMessage(
                    messages,
                    "graphics.identity.download",
                    "Download Font",
                  )}
                </a>
              </div>
            </div>
            <div className="identity-grid__colors">
              {data.colors.map((color) => (
                <div key={color.hex} className="color-card">
                  <span
                    className="color-card__swatch"
                    style={{ background: color.swatch }}
                  />
                  <div className="color-card__details">
                    <p>
                      {getMessage(messages, "graphics.identity.hex", "Hex")}:{" "}
                      {color.hex}
                    </p>
                    <p>
                      {getMessage(messages, "graphics.identity.rgb", "RGB")}:{" "}
                      {color.rgb}
                    </p>
                    <p>
                      {getMessage(messages, "graphics.identity.cmyk", "CMYK")}:{" "}
                      {color.cmyk}
                    </p>
                    <p>
                      {getMessage(
                        messages,
                        "graphics.identity.pantone",
                        "Pantone",
                      )}
                      : {color.pantone}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <SiteFooter />
      </div>
    </>
  );
}

export const graphicsPage = createManifest<GraphicsPageData>({
  key: "graphics",
  slug: "graphics",
  localized: true,
  title: ({ messages }) =>
    getMessage(
      messages,
      "title.graphics",
      "Bitcoin Cash Logos, Brand Assets, and Graphics",
    ),
  description: ({ messages }) =>
    getMessage(
      messages,
      "meta.graphics.description",
      "Download Bitcoin Cash logos, brand assets, merchant buttons, and promotional graphics.",
    ),
  getData: () => buildGraphicsData(),
  render: GraphicsPageView,
});
