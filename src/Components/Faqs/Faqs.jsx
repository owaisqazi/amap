/* eslint-disable react/jsx-key */
/* eslint-disable react/prop-types */
import Accordion from "react-bootstrap/Accordion";
import { useState } from "react";

export default function Faqs({ data }) {
  const [activeKey, setActiveKey] = useState(null);

  const handleToggle = (key) => {
    setActiveKey(activeKey === key ? null : key);
  };

  return (
    <div className="faq">
      <div className="row bg-white m-0 pt-5">
        <div className="col-12 col-md-9 col-lg-6 text-center m-auto">
          <h3 className="global__text">Do you need help?</h3>
          <h2 className="global__heading">
            We answer all your daily questions
          </h2>
        </div>
      </div>
      <div className="container p-sm-0">
        <div className="row px-3 px-sm-0">
          <div className="col-lg-12 py-5">
            <div className="row py-5">
              {data?.map((item, index) => (
                <div key={item.id} className="col-md-6 mb-4">
                  <Accordion activeKey={activeKey} onSelect={handleToggle}>
                    <Accordion.Item eventKey={String(index)}>
                      <Accordion.Header
                        onClick={() => handleToggle(String(index))}
                      >
                        <span className="me-2">{item.question}</span>
                      </Accordion.Header>
                      <Accordion.Body>{item.answer}</Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
