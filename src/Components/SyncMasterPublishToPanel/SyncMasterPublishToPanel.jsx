import React, { useEffect, useMemo, useState } from "react";
import "./SyncMasterPublishToPanel.css";

const DEFAULT_SERVERS = [
  {
    alias: "staging",
    name: "Staging",
    icon: "icon-server fas fa-server",
    status: "Available",
  },
  {
    alias: "production",
    name: "Production",
    icon: "icon-server fas fa-server",
    status: "Unavailable",
  },
  {
    alias: "qa",
    name: "QA",
    icon: "icon-server fas fa-server",
    status: "Available",
  },
];

const CHANGE_GROUPS = [
  {
    key: "node",
    title: "Content",
    itemId: "Content",
    totalCount: 8,
    items: [
      { name: "Home", action: "Update", detail: "Page content changed" },
      { name: "Products", action: "Update", detail: "Child ordering changed" },
      { name: "Contact", action: "Create", detail: "New page on source" },
    ],
  },
  {
    key: "media",
    title: "Media",
    itemId: "Media",
    totalCount: 8,
    items: [
      { name: "hero-banner.jpg", action: "Update", detail: "Binary changed" },
    ],
  },
  {
    key: "domain",
    title: "Domain",
    itemId: "Domain",
    totalCount: 8,
    items: [{ name: "example.com", action: "Update", detail: "Culture mapping changed" }],
  },
  {
    key: "docType",
    title: "ContentType",
    itemId: "ContentType",
    totalCount: 2,
    items: [{ name: "Landing Page", action: "Update", detail: "Allowed template changed" }],
  },
  {
    key: "dataType",
    title: "DataType",
    itemId: "DataType",
    totalCount: 1,
    items: [{ name: "Dropdown", action: "Update", detail: "Prevalues changed" }],
  },
  {
    key: "template",
    title: "Template",
    itemId: "Template",
    totalCount: 1,
    items: [{ name: "Homepage.cshtml", action: "Update", detail: "Template file changed" }],
  },
  {
    key: "file",
    title: "File",
    itemId: "File",
    totalCount: 1,
    items: [{ name: "site.css", action: "Update", detail: "Stylesheet changed" }],
  },
];

function isServerAvailable(server) {
  return server.status === "Available" || server.authentication === "Authorized";
}

function PostSummary({ group }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="post-card">
      <button
        type="button"
        className="post-card-header"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
      >
        <div>
          <h5>{group.title}</h5>
          <p>
            {group.items.length} of {group.totalCount} {group.itemId} item
            {group.totalCount === 1 ? "" : "s"} changed
          </p>
        </div>
        <i className={`fas ${expanded ? "fa-chevron-up" : "fa-chevron-down"}`} />
      </button>

      {expanded && (
        <div className="post-card-body">
          {group.items.map((item) => (
            <div className="post-change-row" key={`${group.key}-${item.name}`}>
              <div className="post-change-icon">
                <i className="fas fa-pen" />
              </div>
              <div>
                <strong>{item.name}</strong>
                <span>
                  {item.action} - {item.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SyncMasterPublishToPanel({ title = "Publish to Server", desc = "Choose a target server and publish the selected item." }) {
  const [servers, setServers] = useState([]);
  const [showLoader, setShowLoader] = useState(true);
  const [errorText, setErrorText] = useState("");
  const [selectedAlias, setSelectedAlias] = useState("");
  const [includeChildren, setIncludeChildren] = useState(true);
  const [deleteMissingItems, setDeleteMissingItems] = useState(true);
  const [restorePoint, setRestorePoint] = useState(false);
  const [scheduledAt, setScheduledAt] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [scheduleView, setScheduleView] = useState(false);
  const [hasScheduled, setHasScheduled] = useState(false);
  const [noChangeView, setNoChangeView] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function getServers() {
      setShowLoader(true);
      setErrorText("");

      if (typeof fetch !== "function") {
        setServers(DEFAULT_SERVERS);
        setShowLoader(false);
        return;
      }

      try {
        const response = await fetch("/api/ServerStatus/GetServerStatus");
        if (!response.ok) {
          throw new Error(`Server status request failed with ${response.status}`);
        }

        const data = await response.json();
        if (!mounted) return;

        const normalizedServers = Array.isArray(data) && data.length ? data : DEFAULT_SERVERS;
        setServers(normalizedServers);
      } catch (err) {
        if (!mounted) return;
        setServers(DEFAULT_SERVERS);
        setErrorText(err.message || "Unable to load servers.");
      } finally {
        if (mounted) setShowLoader(false);
      }
    }

    getServers();

    return () => {
      mounted = false;
    };
  }, []);

  const selectedServer = useMemo(
    () => servers.find((server) => server.alias === selectedAlias),
    [selectedAlias, servers]
  );

  const totalChanges = useMemo(
    () => CHANGE_GROUPS.reduce((total, group) => total + group.items.length, 0),
    []
  );

  const deleteCount = deleteMissingItems ? 2 : 0;
  const updateText = `${totalChanges - deleteCount} updates`;
  const deleteText = deleteMissingItems ? `${deleteCount} deletions` : "";
  const publishDisabled = !selectedServer || publishing || hasScheduled;

  function handleSelectedServer(server) {
    if (!isServerAvailable(server)) return;

    setSelectedAlias((currentAlias) => (currentAlias === server.alias ? "" : server.alias));
    setShowReport(false);
    setScheduleView(false);
    setNoChangeView(false);
    setHasScheduled(false);
  }

  function handleChildSetChange(event) {
    const checked = event.target.checked;
    setIncludeChildren(checked);
    if (!checked) setDeleteMissingItems(false);
  }

  function handleIncludeItems(event) {
    setDeleteMissingItems(event.target.checked);
  }

  function handleRestorePointChange(event) {
    setRestorePoint(event.target.checked);
  }

  function resetPanel() {
    setSelectedAlias("");
    setIncludeChildren(true);
    setDeleteMissingItems(true);
    setRestorePoint(false);
    setScheduledAt("");
    setPublishing(false);
    setShowReport(false);
    setScheduleView(false);
    setHasScheduled(false);
    setNoChangeView(false);
  }

  function publishProcess() {
    if (publishDisabled) return;

    setPublishing(true);
    setShowReport(false);

    window.setTimeout(() => {
      setPublishing(false);
      setShowReport(true);
      setScheduleView(Boolean(scheduledAt));
      setNoChangeView(false);
      setHasScheduled(false);
    }, 800);
  }

  return (
    <div className="syncmaster-page" data-testid="syncmaster-publish-panel">
      <div id="pubEditor">
        <div className="custom-backoffice">
          <form name="mySectionForm" noValidate>
            <div className="umb-editor-view">
              <div className="modal-header">
                <h5 className="modal-title">{title}</h5>
              </div>

              <div data-element="editor-header" className="umb-editor-header umb-panel-header">
                <div className="umb-panel-header-content-wrapper">
                  <div className="umb-panel-header-content">
                    <div className="umb-panel-header-left-side">
                      <div className="umb-panel-header-title-wrapper">
                        <div className="umb-panel-header-name">{title}</div>
                        <div className="umb-panel-header-locked-description">{desc}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="main-modal left syncmstr-scroll" id="selectServer" tabIndex="-1">
                <div className="modal-dialog modal-md m-0">
                  <div className="border-0 p-0">
                    {errorText && (
                      <div className="error-alert p-3">
                        <div className="syncmstr-alert-content">
                          <div>
                            <i className="icon-application-error fas fa-triangle-exclamation" />
                          </div>
                          <div>
                            <div className="umb-box-header-title">
                              <h4 className="black">Error : Something went wrong :(</h4>
                            </div>
                            <div className="umb-box-header-description black">
                              <span className="h6">Error details :- {errorText}.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="modal-body maxheight-auto modal-bg umb-scrollable">
                      <div className="syncmstr-form-group">
                        <div className="card syncmstr-rem-m-1-5">
                          <h5>Select a target</h5>
                          <p className="m-0 light-text">Choose where to publish Content</p>
                          <hr className="syncmstr-rem" />
                          <h5>Servers</h5>
                          <div className="syncmstr-row" id="stage1">
                            <input type="text" id="urlAddress" align="left" hidden readOnly />

                            {servers.map((server) => {
                              const available = isServerAvailable(server);
                              const selected = selectedAlias === server.alias;

                              return (
                                <div
                                  className="flex server-item syncmstr-form-group"
                                  key={server.alias}
                                >
                                  <button
                                    type="button"
                                    className={`flex syncmstr-round-border syncmstr-align-items-center syncmstr-justify-content-between gap-1 w-100 shadow-sm rounded-lg position-relative syncmstr-rem-1 ${
                                      available ? "active" : "disabled"
                                    } ${selected ? "selected" : ""}`}
                                    onClick={() => handleSelectedServer(server)}
                                    disabled={!available}
                                  >
                                    {showLoader && (
                                      <div className="loading-overlay">
                                        <div className="loading" />
                                      </div>
                                    )}
                                    <div className="avatar syncmstr-m-0">
                                      <i className={server.icon || "fas fa-server"} />
                                    </div>
                                    <div className="flex syncmstr-justify-end syncmstr-align-items-start flex-grow-1">
                                      <div className="item-name">
                                        <p>{server.name}</p>
                                        <span
                                          className={`d-flex align-items-center ${
                                            available ? "availble" : "unavailble"
                                          }`}
                                        >
                                          <i className="fas fa-circle" />
                                          {available ? "Available" : "Unavailable"}
                                        </span>
                                      </div>
                                      <span
                                        className={`form-check custom-check ${selected ? "checked" : ""}`}
                                        aria-hidden="true"
                                      >
                                        <i className="fas fa-check" />
                                      </span>
                                    </div>
                                  </button>
                                </div>
                              );
                            })}

                            {!servers.length && !showLoader && <h6>No server added for publish</h6>}
                          </div>
                        </div>

                        {selectedServer && (
                          <div>
                            <div className="card">
                              <h5>{selectedServer.name}: Settings</h5>
                              <p className="m-0 light-text">Push Undefined to {selectedServer.name}</p>
                              <hr className="syncmstr-rem" />

                              <div>
                                <div className="flex syncmstr-align-items-start">
                                  <input
                                    type="checkbox"
                                    onChange={handleChildSetChange}
                                    checked={includeChildren}
                                    className="form-check scale-1 mt-2"
                                  />
                                  <div className="block syncmstr-ml-3">
                                    <h5 className="syncmstr-mt-0">Include Children</h5>
                                    <p className="m-0 light-text">
                                      Include the children of the selected item
                                    </p>
                                  </div>
                                </div>
                                <hr className="syncmstr-rem" />
                                <div
                                  className={`flex syncmstr-align-items-start ${
                                    !includeChildren ? "div-disabled" : ""
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    className="form-check scale-1 mt-2"
                                    onChange={handleIncludeItems}
                                    checked={deleteMissingItems}
                                    disabled={!includeChildren}
                                  />
                                  <div className="block syncmstr-ml-3">
                                    <h5 className="syncmstr-mt-0">Delete Missing Items</h5>
                                    <p className="m-0 light-text">
                                      Remove any items on the target site that are not children of the
                                      selected item
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div className="schedule-section">
                                <hr className="syncmstr-rem" />
                                <div className="d-flex justify-content-between align-items-center">
                                  <div className="d-block">
                                    <h5>Schedule</h5>
                                    <p className="m-0 light-text">
                                      choose when your content is published
                                    </p>
                                  </div>
                                  <input
                                    className="datepicker"
                                    type="datetime-local"
                                    value={scheduledAt}
                                    onChange={(event) => setScheduledAt(event.target.value)}
                                  />
                                </div>
                              </div>

                              <hr className="syncmstr-rem" />
                              <div>
                                <p className="m-0 light-text">
                                  Include children: {includeChildren ? "Yes" : "No"}
                                </p>
                                <p className="m-0 light-text">
                                  Delete missing items: {deleteMissingItems ? "Yes" : "No"}
                                </p>
                                <p className="m-0 light-text">
                                  Restore point: {restorePoint ? "Yes" : "No"}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {selectedServer && (
                        <div className="syncmstr-card syncmstr-m-0 restore-point-card">
                          <div>
                            <div className="flex syncmstr-align-items-center">
                              <div className="syncmstr-mr-9px">
                                <i className="icon-pushpin fas fa-thumbtack" />
                              </div>
                              <div className="umb-box-header-title">
                                <span>
                                  <b>Create a restore point?</b>
                                </span>
                              </div>
                            </div>
                            <div className="umb-box-header-description">
                              <span>
                                <b>
                                  There are one or more changes in this request that will affect the
                                  settings of the site.
                                  <br />
                                  <br />
                                  Changing settings can lead to content loss or other site issues. To
                                  prevent this, consider creating a restore point to revert any changes.
                                </b>
                              </span>
                              <hr className="syncmstr-rem syncmstr-mb-0" />
                              <div>
                                <div className="flex syncmstr-align-items-baseline">
                                  <input
                                    type="checkbox"
                                    onChange={handleRestorePointChange}
                                    checked={restorePoint}
                                    className="form-check scale-1 mt-2"
                                  />
                                  <div className="d-block syncmstr-ml-3">
                                    <h5 className="syncmstr-mt">Create a restore point</h5>
                                    <p className="m-0 light-text">
                                      Create a restore point before making any changes
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {showReport && (
                        <div className="syncmstr-m-0 report-panel">
                          {noChangeView && (
                            <div className="status-card no-change-card">
                              <div className="status-icon">
                                <i className="icon-locate fas fa-location-crosshairs" />
                              </div>
                              <div>
                                <div className="umb-box-header-title">
                                  <span>No changes detected</span>
                                </div>
                                <div className="umb-box-header-description">
                                  <span>
                                    It looks like everything is already in sync between these servers,
                                    so you don't need to do anything.
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}

                          {hasScheduled && (
                            <div className="status-card scheduled-warning-card">
                              <div className="status-icon">
                                <i className="icon-calendar-alt fas fa-calendar-days" />
                              </div>
                              <div>
                                <div className="umb-box-header-title">
                                  <span>Scheduled Item</span>
                                </div>
                                <div className="umb-box-header-description">
                                  <span>
                                    It looks like the content is already scheduled for publishing, so
                                    you can only publish new changes after canceling the schedule.
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}

                          {!noChangeView && !scheduleView && !hasScheduled && (
                            <div>
                              <div className="changes-info">
                                <div className="info-head">
                                  <h6>{totalChanges} changes Detected</h6>
                                </div>
                                <div className="changes-items">
                                  <i className="fas fa-pen" />
                                  <p>{updateText}</p>
                                  {deleteText.length > 0 && (
                                    <div className="changes-items">
                                      <span>|</span>
                                      <i className="fas fa-trash-alt" />
                                      <p>{deleteText}</p>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {CHANGE_GROUPS.map((group) => (
                                <PostSummary group={group} key={group.key} />
                              ))}
                            </div>
                          )}

                          {scheduleView && (
                            <div className="status-card schedule-success-card">
                              <div className="status-icon">
                                <i className="icon-check fas fa-check" />
                              </div>
                              <div>
                                <div className="umb-box-header-title">
                                  <span>Items scheduled</span>
                                </div>
                                <div className="umb-box-header-description">
                                  <span>
                                    Your items have been scheduled for push to {selectedServer.name}.
                                    You can view their status in the publishing queue dashboard.
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {publishing && <div className="loader" aria-label="Publishing" />}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="umb-editor-footer">
              <div className="umb-editor-footer-content-right">
                <button type="button" className="edit-modal-cancel" onClick={resetPanel}>
                  Close
                </button>
                <button
                  type="button"
                  className="btn-main ml-2"
                  onClick={publishProcess}
                  id="pub-Button"
                  disabled={publishDisabled}
                >
                  {publishing ? "Publishing..." : "Publish to Server"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SyncMasterPublishToPanel;
