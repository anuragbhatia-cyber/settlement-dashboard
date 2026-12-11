import type { ReactNode } from 'react'
import { AlertCircle, ArrowLeft, Clock3, Download } from 'lucide-react'
import type { Transaction, Vehicle } from '@/../product/sections/transactions/types'
import {
  amountClass,
  amountLabel,
  formatDate,
  formatTime,
  kindMeta,
  rupees,
  statusMeta,
  tileClass,
} from './format'

interface TransactionDetailProps {
  transaction: Transaction
  /** The failed payment, refund or payment this one points to */
  related?: Transaction
  vehicle?: Vehicle
  onBack?: () => void
  onOpenRelated?: (transactionId: string) => void
  onOpenTicket?: (ticketId: string) => void
  onDownloadReceipt?: (transactionId: string) => void
}

const cardClass = 'rounded-2xl border border-slate-200 bg-white'

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 py-3.5 sm:px-6">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="min-w-0 text-right text-sm font-medium text-slate-900">{children}</dd>
    </div>
  )
}

function LinkButton({ onClick, children }: { onClick?: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="ml-2 inline-flex min-h-11 items-center text-sm font-semibold text-emerald-700 hover:underline"
    >
      {children}
    </button>
  )
}

export function TransactionDetail({
  transaction: t,
  related,
  vehicle,
  onBack,
  onOpenRelated,
  onOpenTicket,
  onDownloadReceipt,
}: TransactionDetailProps) {
  const Icon = kindMeta[t.kind].icon
  const status = statusMeta[t.status]
  const total = t.breakdown?.reduce((s, l) => s + l.amount, 0)
  const canDownload = t.kind === 'challanPayment' && t.status === 'success'

  return (
    <div className="space-y-5">
      {/* Header */}
      <section className={`${cardClass} p-5 sm:p-6`}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to transactions"
            className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <span className="text-sm font-semibold text-slate-500 tabular-nums">{t.txnId}</span>
          <span className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${status.chip}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden />
            {status.label}
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${tileClass(t)}`}>
              <Icon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h1 className="text-xl font-semibold text-slate-900">{t.title}</h1>
              <p className="mt-0.5 text-sm text-slate-500">
                {formatDate(t.createdAt)} · {formatTime(t.createdAt)}
              </p>
            </div>
          </div>
          <div className="sm:text-right">
            <p className={`text-3xl font-semibold tracking-tight tabular-nums ${amountClass(t)}`}>{amountLabel(t)}</p>
            {t.benefit?.worth !== undefined && (
              <p className="mt-0.5 text-sm text-slate-500 tabular-nums">Worth {rupees(t.benefit.worth)}</p>
            )}
          </div>
        </div>

        {t.note && t.status !== 'success' && (
          <p
            className={`mt-5 flex gap-2.5 rounded-xl px-4 py-3 text-sm ${
              t.status === 'failed' ? 'bg-red-50 text-red-800' : 'bg-amber-50 text-amber-900'
            }`}
          >
            {t.status === 'failed' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            {t.note}
          </p>
        )}

        {canDownload && (
          <button
            type="button"
            onClick={() => onDownloadReceipt?.(t.id)}
            className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:w-auto"
          >
            <Download className="h-4 w-4" />
            Download receipt
          </button>
        )}
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        {/* Breakdown: payments only */}
        {t.breakdown && total !== undefined && (
          <section className={cardClass}>
            <h2 className="border-b border-slate-100 px-5 py-4 text-base font-semibold text-slate-900 sm:px-6">Breakdown</h2>
            <dl className="divide-y divide-slate-100">
              {t.breakdown.map((l) => (
                <div key={l.label} className="flex justify-between gap-4 px-5 py-3.5 text-sm sm:px-6">
                  <dt className={l.amount < 0 ? 'text-emerald-700' : 'text-slate-600'}>{l.label}</dt>
                  <dd className={`font-medium tabular-nums ${l.amount < 0 ? 'text-emerald-700' : 'text-slate-900'}`}>
                    {l.amount < 0 ? '−' : ''}
                    {rupees(l.amount)}
                  </dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 bg-slate-50 px-5 py-4 sm:px-6">
                <dt className="text-sm font-semibold text-slate-900">{t.status === 'failed' ? 'Amount' : 'Total paid'}</dt>
                <dd className="text-base font-semibold text-slate-900 tabular-nums">{rupees(total)}</dd>
              </div>
            </dl>
          </section>
        )}

        <section className={cardClass}>
          <h2 className="border-b border-slate-100 px-5 py-4 text-base font-semibold text-slate-900 sm:px-6">Details</h2>
          <dl className="divide-y divide-slate-100">
            <Item label="Transaction ID">
              <span className="tabular-nums">{t.txnId}</span>
            </Item>
            <Item label="Type">
              {kindMeta[t.kind].label} · {t.direction === 'credit' ? 'Credit' : 'Debit'}
            </Item>
            {t.detail && <Item label="For">{t.detail}</Item>}
            {t.method && <Item label={t.benefit ? 'From' : 'Method'}>{t.method}</Item>}
            {vehicle && (
              <Item label="Vehicle">
                <span className="tabular-nums">{vehicle.registrationNo}</span>
              </Item>
            )}
            {t.challanNos && t.challanNos.length > 0 && (
              <Item label={t.challanNos.length === 1 ? 'Challan' : 'Challans'}>
                {t.challanNos.map((n) => (
                  <span key={n} className="block font-mono text-[13px] break-all">
                    {n}
                  </span>
                ))}
              </Item>
            )}
            {t.ticketId && (
              <Item label="Ticket">
                <span className="tabular-nums">{t.ticketId}</span>
                <LinkButton onClick={() => onOpenTicket?.(t.ticketId!)}>View ticket</LinkButton>
              </Item>
            )}
            {related && (
              <Item label={kindMeta[related.kind].label}>
                <span className="tabular-nums">{related.txnId}</span>
                <LinkButton onClick={() => onOpenRelated?.(related.id)}>View</LinkButton>
              </Item>
            )}
          </dl>
        </section>
      </div>
    </div>
  )
}
