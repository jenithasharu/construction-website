import EnquiryForm from '../components/EnquiryForm.jsx';

// Shows the enquiry form on its own page.
export default function RequestQuotePage() {
  return <main className="bg-[#eef0e8] px-[max(10vw,32px)] py-[74px] max-[760px]:px-[26px] max-[760px]:py-[46px]">
    <div className="mx-auto max-w-[900px]">
      <EnquiryForm />
    </div>
  </main>;
}
