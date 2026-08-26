import type { OnboardingPageProps } from "./page_types.ts"
import styles from "./OnboardingPages.module.css";

import background from "../assets/fitmusic/27b05ba3-4710-4bed-95e5-cb5418174211.png"
import homeIndicator from "../assets/shared/ios_home_indicator.svg"
import statusLevels from "../assets/shared/ios_status_levels.svg"
import { BottomWrap } from "../components/BottomWrap"
import { ScreenFrame } from "../components/ScreenFrame"
import { SkipButton } from "../components/SkipButton"
import { TopWrap } from "../components/TopWrap"
import { OnboardingActions } from "../components/OnboardingActions.tsx";
import { Box } from "../components/Box.tsx";
import chooseImage from "../assets/fitmusic/onboarding_03_choose_v2.png";
import matchImage from "../assets/fitmusic/onboarding_03_match_v2.png";
import discoverImage from "../assets/fitmusic/onboarding_03_discover_v2.png"

export function Onboarding03Page({ onNext, onSkip }: OnboardingPageProps) {
  return (
    <ScreenFrame label="온보딩 03" backgroundSrc={background} glowVariant="onboarding_03">
      <TopWrap levelsSrc={statusLevels} />
      {/* 앱의 main은 App이 맡으므로 이 페이지의 내용은 일반 div에 담습니다. */}
      <div className={styles.main_area}>
        <SkipButton onSkip={onSkip} />
        {/* 이 화면에서만 쓰는 문장은 굳이 새 컴포넌트로 쪼개지 않고 페이지에 둡니다. */}
        <div className={styles.headline_block}>
        <h1>고르고,<br/><span>찾고</span>,<br/>발견한다.</h1>
        </div>
        <div className={styles.feature_box_list} aria-label="FitMusic 추천 과정">
          <Box number="01" title="Choose" description={"끌리는 음악과\n분위기를 선택하고"} imageSrc={chooseImage} imageAlt="헤드폰과 음악 일러스트" variant="choose" />
          <Box number="02" title="Match" description={"나의 취향에 맞는\n스타일을 찾고"} imageSrc={matchImage} imageAlt="음악 파형 일러스트" variant="match" />
          <Box number="03" title="Discover" description={"새로운 음악을\n추천받아보세요"} imageSrc={discoverImage} imageAlt="음악 추천 카드 일러스트" variant="discover" />
        </div>
        {/* 현재 첫 번째 안내 화면이며, 누르면 onNext가 실행됩니다. */}
        <OnboardingActions currentPage={2} variant="split" onNext={onNext} />
      </div>
      <BottomWrap indicatorSrc={homeIndicator} />
    </ScreenFrame>
  )
}
