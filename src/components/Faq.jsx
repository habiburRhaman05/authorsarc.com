import FaqList from './FaqList'


export default function Faq() {



  return (

    <>

    <section id="faq" className="bg-paper py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 reveal">
          <span className="font-mono text-[11px] uppercase tracking-[.2em] text-rust">Questions, answered</span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mt-3 font-light">A few things you <span className="text-rust">might wonder.</span></h2>
        </div>
        <FaqList />
      </div>
    </section>

    </>

  )

}

