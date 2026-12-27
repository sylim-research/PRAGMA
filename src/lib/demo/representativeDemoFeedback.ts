// 대표 미션 시연(모델 하우스)의 DCT 예시 답안과 피드백. 시연은 AI를 호출하지 않는다.
// 1차·2차 모두 2026-12-07 운영 수업 경로의 한 번의 연구자 시험 수행(mission log 8d3c8d67-24fe-4616-80e5-b5c7cd9c7a47)에서
// 실제 AI(gpt-6-astra)가 초안과 수정안에 돌려준 피드백 원문이다. 화면과 같은 정규화(normalizeFeedbackResponse)만 거쳤다.
// 원자료: docs/research-trail/evidence/2026-12-07-representative-storage-demo-feedback/recorded-attempt.json
// 2026-10-04 수행(attempt fe5051ac…, gpt-4.1-mini)의 기록은 판정 체계 v2 이전 자료로 증거 폴더에 그대로 보존한다.

import { FeedbackSchema, type RuntimeFeedback } from "@/lib/pragma/feedbackSchema";
import type { FeedbackRequestResult } from "@/lib/mission/missionFeedback";

/**
 * 시연 학습자의 MJT 답안 — 연구자가 구성한 시연 응답이다(2026-10-04, GPT 프로젝트 설계안 채택). 실제 학습자 자료가 아니며,
 * 아래 DCT 기록을 남긴 수행의 MJT 응답과도 다르다(그 수행의 응답은 2026-10-04 증거 파일의 mjt_responses_of_this_attempt와 같다).
 * 채점되는 8자리 = 기준과 같음 6 · 허용 판단 1 · 기준과 다름 1.
 * - A1 단일 표현 판단: 「다소 적절」 — 기준 판단(매우 적절)과 다르지만 허용 판단. 허용 판단 꼬리표의 의미를 실제 선택으로 보여 준다.
 * - A2 판단과 근거: 「다소 부적절」 + 「일을 맡기는 방식」 — 판단·이유 모두 기준과 같음.
 * - A5 복수 표현 비교(화면상 세 번째): 표현 1(能…吗？)만 「너무 직접적」 — 유일한 오판. 麻烦您 같은 추가 완화 표지가 없다고
 *   과잉 판단한 경우를 해설이 바로잡는다. 표현 2·3·4는 기준 판단.
 * - A3 수정안 선택: 기준 선택(想麻烦您帮我核实一下) — 항목을 두지 않으면 기준 답을 쓴다.
 * - A4 직접 수정(채점 없음): 참고 표현을 그대로 베끼지 않은 자연스러운 다른 수정.
 */
export const DEMO_MJT_ANSWERS: Record<string, { pick?: string; reasonId?: string; text?: string; candidatePicks?: Record<string, string> }> = {
  A1: { pick: "somewhat_appropriate" },
  A2: { pick: "somewhat_inappropriate", reasonId: "assumed-acceptance" },
  A5: { candidatePicks: { "A5-0": "too_direct" } },
  A4: { text: "明天我下课比较晚，彩排从七点改到七点半，可以吗？" },
};

export const DEMO_FIRST_DRAFT = "您好，这个周末我不在家，送到门口的快递就麻烦您帮我保管一下了，我周日晚上回来拿。谢谢您。";
export const DEMO_REVISED_DRAFT = "您好，这个周末我不在家，快递已经送到门口了。我周日晚上回来，在那之前能麻烦您帮我暂时保管一下吗？给您添麻烦了，非常感谢！";

/** 초안에 돌아온 실제 1차 AI 피드백(too_direct). 가상 학급 데모도 이 기록만 쓴다. */
export const RECORDED_FIRST_FEEDBACK: RuntimeFeedback = FeedbackSchema.parse({
  "verdicts": {
    "semantic_fidelity": "preserved",
    "grammatical_accuracy": "clean",
    "pragmatic_appropriateness": {
      "feature_code": "request_mitigation_optionality",
      "band_code": "too_direct",
      "scale_code": "somewhat_inappropriate"
    }
  },
  "blocks": {
    "meaning_ko": "택배 도착, 일요일 저녁 귀가, 그때까지의 보관 요청과 감사라는 핵심 내용은 유지되었습니다.",
    "grammar": [],
    "feature_ko": "“就麻烦您帮我保管一下了”는 인사만 나누는 이웃에게 처음 보관을 부탁하면서 이미 수락을 전제한 듯 들릴 수 있습니다. 상대 사정에 따라 부탁을 받아들이지 않아도 된다는 여지를 넣어 보세요.",
    "alternatives": [],
    "discourse_ko": "부재 상황에서 보관 요청, 귀가 시점과 감사로 이어지는 메신저 메시지의 흐름은 자연스럽습니다.",
    "offfocus_warnings": [],
    "hint": {
      "reference_id": "H3",
      "reference_text": "老师您好，我申请交换生需要一封推荐信，请问您方便帮我写一封吗？下周五之前需要。",
      "reference_label": "판단 2",
      "reference_note_ko": "상대가 부탁을 받아들일 여건인지 묻는 기능을 보여 주며, 교수에게 추천서를 부탁하는 장면이라는 점은 이번 이웃 간 보관 요청과 다릅니다.",
      "pattern_ko": "상대의 편의를 조건으로 두는 절은 부탁의 내용을 유지하면서 수락 여부가 아직 정해지지 않았음을 드러내는 자원입니다."
    }
  },
  "uncertainty_flags": [],
  "schema_version": "feedback_v1",
  "held_axes": [],
  "rubric_version": "request_mitigation_optionality@1.1",
  "verdict_scheme": "verdict_v2_scale4_20261125",
  "revision_scope": "feature",
  "provenance": {
    "model": "gpt-6-astra",
    "prompt_version": "feedback_v1_minidiscourse_v8_scale4_hint",
    "content_release_id": "",
    "generated_at": "2026-12-06T15:51:29.824Z"
  }
});

/** 수정안에 돌아온 실제 2차 AI 피드백(within_band). */
export const RECORDED_RECHECK_FEEDBACK: RuntimeFeedback = FeedbackSchema.parse({
  "verdicts": {
    "semantic_fidelity": "preserved",
    "grammatical_accuracy": "clean",
    "pragmatic_appropriateness": {
      "feature_code": "request_mitigation_optionality",
      "band_code": "within_band",
      "scale_code": "very_appropriate"
    }
  },
  "blocks": {
    "meaning_ko": "원문의 핵심 사실과 보관 요청, 부담에 대한 인정과 감사가 유지되었습니다.",
    "grammar": [],
    "feature_ko": "'能麻烦您帮我暂时保管一下吗？'는 가능 여부를 물어 선택권을 남기므로, 인사만 나누던 이웃에게 처음 하는 부탁으로 부담에 맞게 들릴 수 있습니다.",
    "alternatives": [],
    "discourse_ko": "상황 설명에서 귀가 시점과 보관 요청, 감사로 이어지는 흐름이 메신저 메시지로 자연스럽습니다.",
    "offfocus_warnings": []
  },
  "uncertainty_flags": [],
  "schema_version": "feedback_v1",
  "held_axes": [],
  "rubric_version": "request_mitigation_optionality@1.1",
  "verdict_scheme": "verdict_v2_scale4_20261125",
  "revision_scope": "clear",
  "provenance": {
    "model": "gpt-6-astra",
    "prompt_version": "feedback_v1_minidiscourse_v8_scale4_hint",
    "content_release_id": "",
    "generated_at": "2026-12-06T15:52:23.544Z"
  }
});

const normalize = (text: string) => text.replace(/\s+/g, "");

/** 시연용 피드백 요청 — 예시 답안(A·B)에만 준비된 피드백을 돌려주고 AI는 부르지 않는다. */
export async function requestDemoFeedback(_mission: unknown, answer: string): Promise<FeedbackRequestResult> {
  if (normalize(answer) === normalize(DEMO_FIRST_DRAFT)) return { ok: true, feedback: RECORDED_FIRST_FEEDBACK };
  if (normalize(answer) === normalize(DEMO_REVISED_DRAFT)) return { ok: true, feedback: RECORDED_RECHECK_FEEDBACK };
  return { ok: false, error: "시연에서는 AI를 호출하지 않습니다. 예시 입력 버튼으로 예시 답안의 피드백을 확인해 주세요." };
}
