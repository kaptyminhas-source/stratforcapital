// PostHog web analytics. Cookieless: nothing is stored in the visitor's browser.
// Runs only on the live domain, so local and preview traffic is not counted.
(function () {
  if (!/^(www\.)?stratforcapital\.com$/.test(location.hostname)) return;

  var stub = (window.posthog = window.posthog || []);
  stub._i = [[
    "phc_osYFpciLJQLPgaohJhNXGXvkVUeSwLHCs47MjE4J8kUN",
    {
      api_host: "https://us.i.posthog.com",
      persistence: "memory",
      person_profiles: "identified_only",
      disable_session_recording: true
    }
  ]];
  stub.__SV = 1;

  var s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = "https://us-assets.i.posthog.com/static/array.js";
  document.head.appendChild(s);
})();
