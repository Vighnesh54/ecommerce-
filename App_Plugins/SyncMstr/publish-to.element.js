import { html, LitElement, nothing } from '@umbraco-cms/backoffice/external/lit';

const AUTHORIZED_STATUS = 'Authorized';
const ASSET_LINKS = [
  {
    id: 'syncmstr-roboto-font',
    href: 'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap',
    rel: 'stylesheet',
  },
  {
    id: 'syncmstr-font-awesome',
    href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    rel: 'stylesheet',
  },
];

export class SyncMstrPublishToElement extends LitElement {
  static properties = {
    title: { type: String },
    desc: { type: String },
    errText: { type: String },
    errorShow: { type: Boolean },
    showServer: { type: Boolean },
    servers: { type: Array },
    serverAuthenticationList: { type: Object },
    showLoader: { type: Boolean },
    selectSite: { type: Object },
    showChild: { type: Boolean },
    includeChild: { type: Boolean },
    enableChild: { type: Boolean },
    addChild: { type: Boolean },
    deleteItems: { type: Boolean },
    disableItem: { type: Boolean },
    showSchedule: { type: Boolean },
    scheduleDate: { type: String },
    dicofSett: { type: Array },
    restrpoint: { type: Boolean },
    restorePoint: { type: Boolean },
    showReport: { type: Boolean },
    myStyleObj: { type: Object },
    noChangeView: { type: Boolean },
    hasScheduled: { type: Boolean },
    scheduleView: { type: Boolean },
    totalChanges: { type: Number },
    updateText: { type: String },
    deleteText: { type: String },
    showNode: { type: Boolean },
    nodeChanges: { type: Array },
    showMedia: { type: Boolean },
    mediaChanges: { type: Array },
    showDomain: { type: Boolean },
    domainChanges: { type: Array },
    showDocType: { type: Boolean },
    docTypeChanges: { type: Array },
    showDataType: { type: Boolean },
    dataTypeChanges: { type: Array },
    showTemplate: { type: Boolean },
    templatesChanges: { type: Array },
    showFile: { type: Boolean },
    fileOnlyChanges: { type: Array },
    allNodes: { type: Array },
    countDocType: { type: Number },
    countDataType: { type: Number },
    countTemplate: { type: Number },
    countOnlyFiles: { type: Number },
    itemName: { type: String },
    loader: { type: Boolean },
    model: { type: Object },
    pubEnable: { type: Boolean },
  };

  constructor() {
    super();

    this.title = '';
    this.desc = '';
    this.errText = '';
    this.errorShow = false;
    this.showServer = true;
    this.servers = [];
    this.serverAuthenticationList = {};
    this.showLoader = false;
    this.selectSite = undefined;
    this.showChild = false;
    this.includeChild = true;
    this.enableChild = true;
    this.addChild = true;
    this.deleteItems = true;
    this.disableItem = false;
    this.showSchedule = false;
    this.scheduleDate = '';
    this.dicofSett = [];
    this.restrpoint = false;
    this.restorePoint = false;
    this.showReport = false;
    this.myStyleObj = {};
    this.noChangeView = false;
    this.hasScheduled = false;
    this.scheduleView = false;
    this.totalChanges = 0;
    this.updateText = '';
    this.deleteText = '';
    this.showNode = false;
    this.nodeChanges = [];
    this.showMedia = false;
    this.mediaChanges = [];
    this.showDomain = false;
    this.domainChanges = [];
    this.showDocType = false;
    this.docTypeChanges = [];
    this.showDataType = false;
    this.dataTypeChanges = [];
    this.showTemplate = false;
    this.templatesChanges = [];
    this.showFile = false;
    this.fileOnlyChanges = [];
    this.allNodes = [];
    this.countDocType = 0;
    this.countDataType = 0;
    this.countTemplate = 0;
    this.countOnlyFiles = 0;
    this.itemName = 'Undefined';
    this.loader = false;
    this.model = { infiniteMode: true };
    this.pubEnable = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.loadExternalAssets();
  }

  createRenderRoot() {
    // Keep the converted markup in light DOM so existing SyncMstr and Umbraco
    // backoffice class-based styles continue to apply unchanged.
    return this;
  }

  loadExternalAssets() {
    for (const asset of ASSET_LINKS) {
      if (document.getElementById(asset.id)) {
        continue;
      }

      const link = document.createElement('link');
      link.id = asset.id;
      link.href = asset.href;
      link.rel = asset.rel;
      document.head.appendChild(link);
    }
  }

  isServerAuthorized(server) {
    return this.serverAuthenticationList?.[server?.alias] === AUTHORIZED_STATUS;
  }

  styleFromObject(styleObject) {
    if (!styleObject || typeof styleObject !== 'object') {
      return '';
    }

    return Object.entries(styleObject)
      .filter(([, value]) => value !== undefined && value !== null && value !== '')
      .map(([property, value]) => `${this.toKebabCase(property)}: ${value}`)
      .join('; ');
  }

  toKebabCase(value) {
    return value.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
  }

  emitAction(type, detail = {}) {
    this.dispatchEvent(
      new CustomEvent(type, {
        bubbles: true,
        composed: true,
        detail,
      }),
    );
  }

  getSelected(server) {
    if (!this.isServerAuthorized(server)) {
      return;
    }

    this.selectSite = server;
    this.showChild = true;
    this.emitAction('syncmstr-server-selected', { server });
  }

  childSetChange(event) {
    this.addChild = event.target.checked;
    this.emitAction('syncmstr-child-change', { addChild: this.addChild });
  }

  includeItems(event) {
    this.deleteItems = event.target.checked;
    this.emitAction('syncmstr-include-items-change', { deleteItems: this.deleteItems });
  }

  restrpntChange(event) {
    this.restorePoint = event.target.checked;
    this.emitAction('syncmstr-restore-point-change', { restorePoint: this.restorePoint });
  }

  scheduleDateChange(event) {
    this.scheduleDate = event.target.value;
    this.emitAction('syncmstr-schedule-change', { scheduleDate: this.scheduleDate });
  }

  publishProcess() {
    if (this.pubEnable) {
      return;
    }

    this.emitAction('syncmstr-publish', {
      server: this.selectSite,
      addChild: this.addChild,
      deleteItems: this.deleteItems,
      restorePoint: this.restorePoint,
      scheduleDate: this.scheduleDate,
    });
  }

  close() {
    this.model?.close?.();
    this.emitAction('syncmstr-close');
  }

  renderServer(server) {
    const authorized = this.isServerAuthorized(server);
    const checked = Boolean(this.selectSite && this.selectSite.alias === server.alias);
    const statusClass = authorized ? 'availble' : 'unavailble';
    const cardStateClass = authorized ? 'active' : 'disabled';

    return html`
      <div
        class="flex server-item syncmstr-form-group"
        style="margin-top: 0px; position: relative; padding-left: 11px; padding-right: 11px; width: 12.5rem;"
      >
        <div
          class="flex syncmstr-round-border syncmstr-align-items-center syncmstr-justify-content-between gap-1 w-100 shadow-sm rounded-lg position-relative syncmstr-rem-1 ${cardStateClass}"
        >
          ${this.showLoader
            ? html`
                <div class="loading-overlay">
                  <div class="loading"></div>
                </div>
              `
            : nothing}
          <div class="avatar syncmstr-m-0"><i class="${server.icon ?? ''}"></i></div>
          <div class="flex syncmstr-justify-end syncmstr-align-items-start flex-grow-1 ">
            <div class="item-name">
              <p>${server.name}</p>
              <span class="d-flex align-items-center ${statusClass}">
                <i class="fas fa-circle"></i>
                ${authorized ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <input
              type="checkbox"
              class="form-check"
              style="margin-left: 17%;"
              aria-label="Select ${server.name}"
              ?checked=${checked}
              ?disabled=${!authorized}
              @change=${() => this.getSelected(server)}
            />
          </div>
        </div>
      </div>
    `;
  }

  renderSettings() {
    if (!this.showChild || !this.selectSite) {
      return nothing;
    }

    return html`
      <div>
        <div class="card">
          <h5>${this.selectSite.name}: Settings</h5>
          <p class="m-0 light-text">Push ${this.itemName} to ${this.selectSite.name}</p>
          <hr class="syncmstr-rem" />
          ${this.includeChild
            ? html`
                <div>
                  <div class="flex syncmstr-align-items-start">
                    <input
                      type="checkbox"
                      class="form-check scale-1 mt-2"
                      ?checked=${this.addChild}
                      @change=${this.childSetChange}
                    />
                    <div class="block syncmstr-ml-3">
                      <h5 class="syncmstr-mt-0">Include Children</h5>
                      <p class="m-0 light-text">Include the children of the selected item</p>
                    </div>
                  </div>
                  <hr class="syncmstr-rem" />
                  <div class="flex syncmstr-align-items-start ${this.disableItem ? 'div-disabled' : ''}">
                    <input
                      type="checkbox"
                      class="form-check scale-1 mt-2"
                      ?checked=${this.deleteItems}
                      @change=${this.includeItems}
                    />
                    <div class="block syncmstr-ml-3">
                      <h5 class="syncmstr-mt-0">Delete Missing Items</h5>
                      <p class="m-0 light-text">
                        Remove any items on the target site that are not children
                        of the selected item
                      </p>
                    </div>
                  </div>
                </div>
              `
            : nothing}
          ${!this.enableChild ? html`<div><label>This item has no children to sync</label></div>` : nothing}
          ${this.showSchedule
            ? html`
                <div>
                  <hr class="syncmstr-rem" />
                  <div class="d-flex justify-content-between align-items-center">
                    <div class="d-block">
                      <h5>Schedule</h5>
                      <p class="m-0 light-text">choose when your content is published</p>
                    </div>
                    <input
                      type="datetime-local"
                      class="form-control"
                      .value=${this.scheduleDate}
                      @change=${this.scheduleDateChange}
                    />
                  </div>
                </div>
              `
            : nothing}
          <hr class="syncmstr-rem" />
          ${this.dicofSett.map((setting) => html`<p class="m-0 light-text">${setting}</p>`)}
        </div>
      </div>
    `;
  }

  renderRestorePoint() {
    if (!this.restrpoint) {
      return nothing;
    }

    return html`
      <div
        style="display: flex; gap: 9px; background: white; margin-bottom: 18px; border: 0px;"
        class="mt-0 syncmstr-card syncmstr-m-0"
      >
        <div>
          <div class="flex syncmstr-align-items-center">
            <div class="syncmstr-mr-9px">
              <i class="icon-pushpin" style="color: green;font-size: xx-large;"></i>
            </div>
            <div class="umb-box-header-title">
              <span><b>Create a restore point?</b></span>
            </div>
          </div>
          <div class="umb-box-header-description" style="margin-top: 7px;">
            <span>
              <b>
                There are one or more changes in this request that will affect the settings of the site.<br />
                <br />
                Changing settings can lead to content loss or other site issues. To prevent this, consider creating a restore point to revert any changes.
              </b>
            </span>
            <hr class="syncmstr-rem syncmstr-mb-0" />
            <div>
              <div class="flex syncmstr-align-items-baseline">
                <input
                  type="checkbox"
                  class="form-check scale-1 mt-2"
                  ?checked=${this.restorePoint}
                  @change=${this.restrpntChange}
                />
                <div class="d-block syncmstr-ml-3">
                  <h5 class="syncmstr-mt">Create a restore point</h5>
                  <p class="m-0 light-text">Create a restore point before making any changes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderReport() {
    if (!this.showReport) {
      return nothing;
    }

    return html`
      <div style=${this.styleFromObject(this.myStyleObj)} class="syncmstr-m-0">
        ${this.noChangeView
          ? html`
              <div style="display: flex; gap: 9px; padding: 10px;" class="mt-3 mb-3 p-3">
                <div style="margin: auto;">
                  <i class="icon-locate" style="color: green;font-size: xx-large;"></i>
                </div>
                <div>
                  <div class="umb-box-header-title">
                    <span>No changes detected</span>
                  </div>
                  <div class="umb-box-header-description" style="margin-top: 7px;">
                    <span>
                      It looks like everything is already in sync between
                      these servers, so you don't need to do anything.
                    </span>
                  </div>
                </div>
              </div>
            `
          : nothing}
        ${this.hasScheduled
          ? html`
              <div style="display: flex; gap: 9px; background: white; padding: 13px;" class="mt-3 mb-3 p-3">
                <div style="margin: auto;">
                  <i class="icon-calendar-alt" style="color: orange;font-size: xxx-large;"></i>
                </div>
                <div>
                  <div class="umb-box-header-title">
                    <span>Scheduled Item</span>
                  </div>
                  <div class="umb-box-header-description" style="margin-top: 7px;">
                    <span>
                      It looks like the content is already scheduled for publishing, so you can only publish new changes after canceling the schedule.
                    </span>
                  </div>
                </div>
              </div>
            `
          : nothing}
        ${!this.noChangeView && !this.scheduleView && !this.hasScheduled
          ? html`
              <div>
                <div class="changes-info">
                  <div class="info-head">
                    <h6>${this.totalChanges} changes Detected</h6>
                  </div>
                  <div class="changes-items">
                    <i class="fas fa-pen"></i>
                    <p>${this.updateText}</p>
                    ${this.deleteText.length
                      ? html`
                          <div class="changes-items">
                            <span>|</span>
                            <i class="fas fa-trash-alt"></i>
                            <p>${this.deleteText}</p>
                          </div>
                        `
                      : nothing}
                  </div>
                </div>
              </div>
            `
          : nothing}
        ${this.scheduleView
          ? html`
              <div style="display: flex; gap: 9px; padding: 10px;">
                <div style="margin: auto;">
                  <i class="icon-check" style="color: green; font-size: 58px;"></i>
                </div>
                <div>
                  <div class="umb-box-header-title">
                    <span>Items scheduled</span>
                  </div>
                  <div class="umb-box-header-description" style="margin-top: 7px;">
                    <span>
                      Your items have been scheduled for push to ${this.selectSite?.name}.
                      You can view their status in the publishing queue dashboard.
                    </span>
                  </div>
                </div>
              </div>
            `
          : nothing}
      </div>
    `;
  }

  renderPost(show, changes, totalCount, itemId) {
    if (!show) {
      return nothing;
    }

    const changeList = Array.isArray(changes) ? changes : [];

    return html`
      <div>
        ${changeList.length
          ? html`
              <post
                .array=${changeList}
                array=${JSON.stringify(changeList)}
                .changecount=${changeList.length}
                changecount=${changeList.length}
                .totalcount=${totalCount}
                totalcount=${totalCount}
                itemid=${itemId}
              ></post>
            `
          : nothing}
      </div>
    `;
  }

  renderFooter() {
    if (!this.model?.infiniteMode) {
      return nothing;
    }

    return html`
      <div class="umb-editor-footer" style="position:fixed">
        <div class="umb-editor-footer-content-right">
          <button
            type="button"
            class="edit-modal-cancel"
            data-dismiss="modal"
            label-key="general_close"
            shortcut="esc"
            @click=${this.close}
          >
            Close
          </button>
          <button
            type="button"
            class="btn-main ml-2 ${this.pubEnable ? 'div-disabled' : ''}"
            shortcut="enter"
            data-dismiss="modal"
            data-toggle="modal"
            data-target="#report"
            id="pub-Button"
            value="Publish to server"
            ?disabled=${this.pubEnable}
            @click=${this.publishProcess}
          >
            Publish to Server
          </button>
        </div>
      </div>
    `;
  }

  render() {
    return html`
      <div id="pubEditor">
        <div class="custom-backoffice">
          <form name="mySectionForm" novalidate>
            <div>
              <div class="modal-header" style="border-top-left-radius: 0px;">
                <h5 class="modal-title" style="color:white;">${this.title}</h5>
              </div>
              <div data-element="editor-header" class="umb-editor-header umb-panel-header">
                <div class="umb-panel-header-content-wrapper " style="padding: 10px;">
                  <div class="umb-panel-header-content">
                    <div class="umb-panel-header-left-side">
                      <div class="umb-panel-header-title-wrapper">
                        <div class="umb-panel-header-name">${this.title}</div>
                        <div class="umb-panel-header-locked-description">${this.desc}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="main-modal left syncmstr-scroll" id="selectServer" tabindex="-1">
                <div class="modal-dialog modal-md m-0">
                  <div class="border-0 p-0">
                    ${this.errorShow
                      ? html`
                          <div style="display: flex; gap: 9px; " class="error-alert p-3">
                            <div style="display: flex; gap: 9px; ">
                              <div>
                                <i class="icon-application-error" style="color: #a70d0d; font-size: xx-large;"></i>
                              </div>
                              <div>
                                <div class="umb-box-header-title" style="color: white;">
                                  <h4 class="black">Error : Something went wrong :(</h4>
                                </div>
                                <div class="umb-box-header-description black" style="margin-top: 7px;">
                                  <span class="h6"> Error details :- ${this.errText}. </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        `
                      : nothing}
                    <div class="modal-body maxheight-auto modal-bg umb-scrollable" style="margin-top: 20px; padding-bottom: 100vh; ">
                      ${this.showServer
                        ? html`
                            <div class="syncmstr-form-group">
                              <div class="card syncmstr-rem-m-1-5">
                                <h5>Select a target</h5>
                                <p class="m-0 light-text">Choose where to publish Content</p>
                                <hr class="syncmstr-rem" />
                                <h5>Servers</h5>
                                <div
                                  class="syncmstr-row"
                                  style="justify-content: space-between; margin-right: -15px; margin-left: -15px;"
                                  id="stage1"
                                >
                                  <input type="text" id="urlAddress" align="left" style="display:none" />
                                  ${(Array.isArray(this.servers) ? this.servers : []).map((server) => this.renderServer(server))}
                                  ${!(Array.isArray(this.servers) ? this.servers : []).length && !this.showLoader
                                    ? html`<div><h6>No server added for publish</h6></div>`
                                    : nothing}
                                </div>
                              </div>
                              ${this.renderSettings()}
                            </div>
                          `
                        : nothing}

                      ${this.renderRestorePoint()}
                      ${this.renderReport()}
                      ${this.renderPost(this.showNode, this.nodeChanges, (Array.isArray(this.allNodes) ? this.allNodes : []).length, 'Content')}
                      ${this.renderPost(this.showMedia, this.mediaChanges, (Array.isArray(this.allNodes) ? this.allNodes : []).length, 'Media')}
                      ${this.renderPost(this.showDomain, this.domainChanges, (Array.isArray(this.allNodes) ? this.allNodes : []).length, 'Domain')}
                      ${this.renderPost(this.showDocType, this.docTypeChanges, this.countDocType, 'ContentType')}
                      ${this.renderPost(this.showDataType, this.dataTypeChanges, this.countDataType, 'DataType')}
                      ${this.renderPost(this.showTemplate, this.templatesChanges, this.countTemplate, 'Template')}
                      ${this.renderPost(this.showFile, this.fileOnlyChanges, this.countOnlyFiles, 'File')}
                      ${this.loader ? html`<div class="loader"></div>` : nothing}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            ${this.renderFooter()}
          </form>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('syncmstr-publish-to')) {
  customElements.define('syncmstr-publish-to', SyncMstrPublishToElement);
}

export default SyncMstrPublishToElement;
