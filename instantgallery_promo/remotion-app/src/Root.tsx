import React from "react";
import { Composition } from "remotion";
import { BusinessOnlineMasterV2 } from "./brands/BusinessOnline/BusinessOnlineMasterV2";
import { BusinessOnlineMaster24s } from "./brands/BusinessOnline/BusinessOnlineMaster24s";
import { BusinessOnlinePromo } from "./brands/BusinessOnline/BusinessOnlinePromo";
import {
  BusinessOnlinePortfolio78s,
  BUSINESS_ONLINE_PORTFOLIO_78S_DURATION,
} from "./brands/BusinessOnline/BusinessOnlinePortfolio78s";
import { InstantGalleryCommercial } from "./brands/InstantGallery/InstantGalleryCommercial";
import {
  InstantGallery500Leads57s,
  INSTANTGALLERY_500LEADS_DURATION,
} from "./brands/InstantGallery/InstantGallery500Leads57s";
import {
  InstantGalleryFaceSearch41s,
  INSTANTGALLERY_41S_DURATION,
} from "./brands/InstantGallery/InstantGalleryFaceSearch41s";
import { InstantGalleryV2Luxury } from "./brands/InstantGallery/InstantGalleryV2Luxury";
import { InstantGalleryV3Master } from "./brands/InstantGallery/InstantGalleryV3Master";
import {
  Act1NotifsLayer,
  Act2GalleryLayer,
  Act3UpiOverlayLayer,
  Act4VipOverlayLayer,
  Act5OutroOverlayLayer,
  V3CaptionsLayer,
} from "./brands/InstantGallery/V3Layers";
import {
  V4Act1Thread,
  V4Act2GalleryMatch,
  V4Act3UpiRack,
  V4Act4VipOffer,
  V4Act5Outro,
} from "./brands/InstantGallery/V4Layers";
import {
  ShowcaseLightA,
  ShowcaseLightB,
  ShowcaseLightC,
} from "./showcase/LightModeShowcase";
import {
  InstantGalleryUniversalTest,
  UNIVERSAL_TEST_DURATION,
} from "./showcase/UniversalTestReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="InstantGallery500Leads57s"
        component={InstantGallery500Leads57s}
        durationInFrames={INSTANTGALLERY_500LEADS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="InstantGalleryFaceSearch41s"
        component={InstantGalleryFaceSearch41s}
        durationInFrames={INSTANTGALLERY_41S_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="InstantGalleryUniversalTest"
        component={InstantGalleryUniversalTest}
        durationInFrames={UNIVERSAL_TEST_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShowcaseLightA"
        component={ShowcaseLightA}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShowcaseLightB"
        component={ShowcaseLightB}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShowcaseLightC"
        component={ShowcaseLightC}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BusinessOnlineMasterV2"
        component={BusinessOnlineMasterV2}
        durationInFrames={1820}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="BusinessOnlinePortfolio78s"
        component={BusinessOnlinePortfolio78s}
        durationInFrames={BUSINESS_ONLINE_PORTFOLIO_78S_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BusinessOnlineMaster24s"
        component={BusinessOnlineMaster24s}
        durationInFrames={1440}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="BusinessOnlinePromo"
        component={BusinessOnlinePromo}
        durationInFrames={1005}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition id="V4Act1Thread" component={V4Act1Thread} durationInFrames={155} fps={30} width={1080} height={1920} defaultProps={{ showSafeZones: false }} />
      <Composition id="V4Act2GalleryMatch" component={V4Act2GalleryMatch} durationInFrames={165} fps={30} width={1080} height={1920} defaultProps={{ showSafeZones: false }} />
      <Composition id="V4Act3UpiRack" component={V4Act3UpiRack} durationInFrames={213} fps={30} width={1080} height={1920} defaultProps={{ showSafeZones: false }} />
      <Composition id="V4Act4VipOffer" component={V4Act4VipOffer} durationInFrames={128} fps={30} width={1080} height={1920} defaultProps={{ showSafeZones: false }} />
      <Composition id="V4Act5Outro" component={V4Act5Outro} durationInFrames={120} fps={30} width={1080} height={1920} defaultProps={{ showSafeZones: false }} />

      <Composition id="Act1NotifsLayer" component={Act1NotifsLayer} durationInFrames={151} fps={30} width={1080} height={1920} />
      <Composition id="Act2GalleryLayer" component={Act2GalleryLayer} durationInFrames={54} fps={30} width={1080} height={1920} />
      <Composition id="Act3UpiOverlayLayer" component={Act3UpiOverlayLayer} durationInFrames={180} fps={30} width={1080} height={1920} />
      <Composition id="Act4VipOverlayLayer" component={Act4VipOverlayLayer} durationInFrames={134} fps={30} width={1080} height={1920} />
      <Composition id="Act5OutroOverlayLayer" component={Act5OutroOverlayLayer} durationInFrames={141} fps={30} width={1080} height={1920} />
      <Composition id="V3CaptionsLayer" component={V3CaptionsLayer} durationInFrames={519} fps={30} width={1080} height={1920} />
      <Composition
        id="InstantGalleryV3Master"
        component={InstantGalleryV3Master}
        durationInFrames={660}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="InstantGalleryV2Luxury"
        component={InstantGalleryV2Luxury}
        durationInFrames={585}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="InstantGalleryCommercial"
        component={InstantGalleryCommercial}
        durationInFrames={975}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          transparentBg: false,
        }}
      />
    </>
  );
};
