import type { Art } from "../content/caseStudies"

/** Drawn stand-in for projects without a screenshot */
function CardArt({ art }: { art: Art }) {
  if (art === "mcp") {
    return (
      <div className="art" aria-hidden="true">
        <span className="c">{"// tools/list · scissero-mcp"}</span>
        <br />
        <span className="k">markup</span> generate_markup, get_playbook
        <br />
        <span className="k">screening</span> run_aml_check, list_entities
        <br />
        <span className="k">ddq</span> run_ddq, approve_ddq
        <br />
        <span className="k">compliance</span> list_my_obligations
        <br />
        <span className="k">extraction</span> ask_about_documents
        <br />
        <span className="s">✓ 90+ tools · stdio + HTTP · OAuth</span>
      </div>
    )
  }
  if (art === "doc") {
    return (
      <div className="art" aria-hidden="true">
        <span className="c">{"<!-- trade.xml → term sheet -->"}</span>
        <br />
        <span className="k">{"<Product>"}</span>Phoenix Autocall
        <span className="k">{"</Product>"}</span>
        <br />
        <span className="k">{"<Barrier type="}</span>
        <span className="s">"reverse-split"</span>
        <span className="k">{"/>"}</span>
        <br />
        <span className="k">{"<Coupon>"}</span>conditional
        <span className="k">{"</Coupon>"}</span>
        <br />
        <br />
        <span className="c">blackline vs PROD</span>
        <br />
        <span className="s">✓ 0 differences</span>
      </div>
    )
  }
  if (art === "site") {
    return (
      <div className="art site" aria-hidden="true">
        <b>FangShi</b>
        <span>Piano lessons</span>
        <div className="bar" />
        <div className="bar short" />
      </div>
    )
  }
  return (
    <div className="art app" aria-hidden="true">
      <div className="phone">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  )
}

export default CardArt
