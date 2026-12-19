import React, { useEffect } from 'react';
import { IDENTITY } from '../data/portfolio';

const WIDGET_SCRIPT_SRC = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
const WIDGET_SCRIPT_ID = 'elevenlabs-convai-script';

const Jimoh = () => {
  useEffect(() => {
    if (document.getElementById(WIDGET_SCRIPT_ID)) return;
    const script = document.createElement('script');
    script.id = WIDGET_SCRIPT_ID;
    script.src = WIDGET_SCRIPT_SRC;
    script.async = true;
    script.type = 'text/javascript';
    document.body.appendChild(script);
  }, []);

  return (
    <div className="jimoh-widget-container">
      <elevenlabs-convai agent-id={IDENTITY.elevenLabsAgentId}></elevenlabs-convai>
    </div>
  );
};

export default Jimoh;
