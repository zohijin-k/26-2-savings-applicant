import type { UploadedDocument } from '../api.ts'
import Notice from './Notice.tsx'
import { reviewNoticeFix } from '../lib/document-status.ts'

/** Only the server's public reading guidance belongs here; no officer findings. */
export default function DocumentReviewNotices({ document, submitted = false }: { document: UploadedDocument; submitted?: boolean }) {
  if (!document.review_notices?.length) return null
  return (
    <Notice tone="info" title="원본 확인 필요">
      {document.review_notices.map((notice) => (
        <div key={notice.code}>
          <p>{notice.message}</p>
          <p>{reviewNoticeFix(notice.how_to_fix, submitted)}</p>
        </div>
      ))}
    </Notice>
  )
}
