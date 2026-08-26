import styles from "./OnboardingPages.module.css";
import background from "../assets/fitmusic/image 12.png"

import homeIndicator from "../assets/shared/ios_home_indicator.svg"
import statusLevels from "../assets/shared/ios_status_levels.svg"
import { BottomWrap } from "../components/BottomWrap"
import { ScreenFrame } from "../components/ScreenFrame"
import { TopWrap } from "../components/TopWrap"
import { OnboardingActions } from "../components/OnboardingActions.tsx";

interface Onboarding04PageProps{
  readonly onNext : () => void;
}

export function Onboarding04Page({ onNext } :Onboarding04PageProps){
  return (
    <ScreenFrame label="온보딩 04" backgroundSrc={background} glowVariant="onboarding_04">
      <TopWrap levelsSrc={statusLevels} />
      <div className={styles.main_area}>
        <div className={styles.final_copy}>
          <h1>간단한 질문으로<br />당신의 <span>스타일</span>을</h1>
          <p>몇가지 질문으로 당신의 스타일에<br />맞는 노래를 찾아보세요</p>
        </div>
          {/* 현재 첫 번째 안내 화면이며, 누르면 onNext가 실행됩니다. */}
        <OnboardingActions currentPage={3} variant="stacked" onNext={onNext} />
      </div>
      <BottomWrap  indicatorSrc={homeIndicator}/>
    </ScreenFrame>
  )
}
