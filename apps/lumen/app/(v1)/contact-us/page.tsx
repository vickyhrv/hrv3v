import type { Metadata } from 'next'
import { contact, company } from '@hrv/core/content'
import { EnquiryForm } from '@hrv/core/ui'
import { PageHero, ItemList } from '@/components/blocks'

export const metadata: Metadata = { title: 'Contact us', description: contact.title }

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact us" title={contact.title} />
      <section className="section-tight wrap split">
        <div className="stack">
          <h2 className="h3">Head office</h2>
          <p className="body">
            {company.legal}
            <br />
            {company.address}
          </p>
          <ItemList items={contact.channels} />
        </div>
        <div className="form-panel">
          <h2 className="h2" style={{ marginBottom: 32 }}>
            Write an enquiry
          </h2>
          <EnquiryForm />
        </div>
      </section>
    </>
  )
}
