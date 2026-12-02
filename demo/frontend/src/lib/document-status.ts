/**
 * 신청자 서류 상태 표시 (#23, 11-27).
 *
 * 신청자 공개 상태는 파일 수신(UPLOADED), 원본 확인 필요(REVIEW_REQUIRED),
 * 확정 수정 필요(REUPLOAD_REQUIRED)를 구분한다. 원본 확인 필요는 제출을 막지 않는다.
 * 공개 상태와 안내는 서버가 정하며, 내부 심사 결과나 자동 적합을 뜻하지 않는다.
 */
import type { DocStatus } from '../api.ts'
import type { IconName } from '../components/Icon.tsx'

export interface DocumentStatusPresentation {
  label: string
  icon: IconName
  /** 배지 클래스. UPLOADED는 공용 `.status-badge` 기본(회색 중립)만 쓴다. */
  className: string
}

export const APPLICANT_DOCUMENT_STATUS = {
  UPLOADED: { label: '업로드됨', icon: 'file', className: 'status-badge' },
  REVIEW_REQUIRED: { label: '원본 확인 필요', icon: 'info', className: 'status-badge' },
  REUPLOAD_REQUIRED: { label: '다시 올려 주세요', icon: 'refresh', className: 'status-badge status-badge--reupload_required' },
} satisfies Record<DocStatus, DocumentStatusPresentation>

/** 업로드됨 서류 곁에 두는 고정 안내. 서류별 내부 판정을 드러내지 않는다(모든 UPLOADED에 같은 문장). */
export const UPLOADED_REVIEW_NOTE = '업로드됨은 파일이 접수됐다는 뜻이며, 서류가 요건에 맞는지는 담당자가 원본을 보고 확인합니다.'

/** 화면 읽기 프로그램에 알리는 업로드 결과. */
export function uploadAnnouncement(label: string, status: DocStatus | null): string {
  if (status === 'REVIEW_REQUIRED') return `${label} 원본 확인이 필요합니다. 안내를 확인해 주세요.`
  return status === 'REUPLOAD_REQUIRED' ? `${label} 다시 올려야 합니다. 안내를 확인해 주세요.` : `${label} 업로드됨`
}

/** Submitted originals cannot be replaced through the draft upload flow. */
export function reviewNoticeFix(howToFix: string, submitted: boolean): string {
  return submitted
    ? '제출한 서류는 담당자가 원본을 확인합니다. 수정이 필요하면 문의처로 연락해 주세요.'
    : howToFix
}
