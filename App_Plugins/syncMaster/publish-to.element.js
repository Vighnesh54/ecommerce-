import { html, nothing } from '@umbraco-cms/backoffice/external/lit';
import { UMB_AUTH_CONTEXT } from '@umbraco-cms/backoffice/auth';
import { UmbModalBaseElement } from '@umbraco-cms/backoffice/modal';

const DEFAULT_API_URLS = {
  publishBaseUrl: '/Umbraco/PublishContent/publish/',
  serverConfigBaseUrl: '/Umbraco/PublishContent/ServerConfig/'
};

class PublishTocontroller extends UmbModalBaseElement {
  static properties = {
    model: { type: Object },
    detail: { state: true },
    expand: { state: true },
    pubEnable: { state: true },
    desc: { state: true },
    title: { state: true },
    selectSite: { state: true },
    docTypeAllDiff: { state: true },
    domainAllDiff: { state: true },
    templateAllDiff: { state: true },
    dataTypeAllDiff: { state: true },
    fileAllDiff: { state: true },
    uCount: { state: true },
    rCount: { state: true },
    addChild: { state: true },
    deleteItems: { state: true },
    serverAuthenticationList: { state: true },
    showMedia: { state: true },
    showDomain: { state: true },
    showDocType: { state: true },
    showDataType: { state: true },
    showServer: { state: true },
    showChild: { state: true },
    showSchedule: { state: true },
    showReport: { state: true },
    showNode: { state: true },
    showFile: { state: true },
    showTemplate: { state: true },
    showLoader: { state: true },
    errorShow: { state: true },
    errText: { state: true },
    metaData: { state: true },
    scheduleTime: { state: true },
    servers: { state: true },
    dicofSett: { state: true },
    includeParent: { state: true },
    includeChild: { state: true },
    enableChild: { state: true },
    parentID: { state: true },
    disableItem: { state: true },
    restorePoint: { state: true },
    backgroundProcess: { state: true },
    allNodes: { state: true },
    docTypeNeedToPublish: { state: true },
    nodesNeedToPublish: { state: true },
    mediaNeedToPublish: { state: true },
    domainsNeedToPublish: { state: true },
    dataTypeNeedToPublish: { state: true },
    filesNeedToPublish: { state: true },
    fileOnlyChanges: { state: true },
    fileDifference: { state: true },
    templatesChanges: { state: true },
    nodeChanges: { state: true },
    mediaChanges: { state: true },
    domainChanges: { state: true },
    docTypeChanges: { state: true },
    dataTypeChanges: { state: true },
    myStyleObj: { state: true },
    noChangeView: { state: true },
    scheduleView: { state: true },
    hasScheduled: { state: true },
    changeDet: { state: true },
    loader: { state: true },
    updateText: { state: true },
    deleteText: { state: true },
    totalChanges: { state: true },
    restrpoint: { state: true },
    sectionExpanded: { state: true },
    detailDialog: { state: true },
    pubButtonHidden: { state: true },
    stage1Hidden: { state: true }
  };

  constructor() {
    super();

    this.authContext = undefined;
    this.initialized = false;

    this.detail = true;
    this.expand = true;
    this.pubEnable = true;
    this.desc = 'Select a server for publish';
    this.title = 'Select a server';
    this.selectSite = null;
    this.docTypeAllDiff = [];
    this.domainAllDiff = [];
    this.templateAllDiff = [];
    this.dataTypeAllDiff = [];
    this.fileAllDiff = [];
    this.uCount = 0;
    this.rCount = 0;
    this.addChild = true;
    this.deleteItems = true;
    this.serverAuthenticationList = {};
    this.metaData = [];
    this.scheduleTime = '';
    this.servers = [];
    this.dicofSett = [];
    this.includeParent = false;
    this.includeChild = false;
    this.enableChild = false;
    this.disableItem = false;
    this.restorePoint = false;
    this.backgroundProcess = false;
    this.allNodes = [];
    this.docTypeNeedToPublish = [];
    this.nodesNeedToPublish = [];
    this.mediaNeedToPublish = [];
    this.domainsNeedToPublish = [];
    this.dataTypeNeedToPublish = [];
    this.filesNeedToPublish = [];
    this.fileOnlyChanges = [];
    this.fileDifference = [];
    this.templatesChanges = [];
    this.nodeChanges = [];
    this.mediaChanges = [];
    this.domainChanges = [];
    this.docTypeChanges = [];
    this.dataTypeChanges = [];
    this.myStyleObj = {};
    this.noChangeView = false;
    this.scheduleView = false;
    this.hasScheduled = false;
    this.changeDet = false;
    this.loader = false;
    this.updateText = '';
    this.deleteText = '';
    this.totalChanges = 0;
    this.restrpoint = false;
    this.sectionExpanded = {};
    this.detailDialog = null;
    this.pubButtonHidden = false;
    this.stage1Hidden = false;
    this.showMedia = false;
    this.showDomain = false;
    this.showDocType = false;
    this.showDataType = false;
    this.showServer = false;
    this.showChild = false;
    this.showSchedule = false;
    this.showReport = false;
    this.showNode = false;
    this.showFile = false;
    this.showTemplate = false;
    this.showLoader = false;
    this.errorShow = false;
    this.errText = '';
    this.step = 0;

    this.consumeContext?.(UMB_AUTH_CONTEXT, (instance) => {
      this.authContext = instance;
    });
  }

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    this.initializeFromModel();
  }

  updated(changedProperties) {
    if (!this.initialized && (changedProperties.has('data') || changedProperties.has('model'))) {
      this.initializeFromModel();
    }
  }

  initializeFromModel() {
    if (this.initialized) {
      return;
    }

    try {
      this.initialized = true;
      this.model = this.data?.model ?? this.data ?? this.model ?? {};
      this.apiUrl = this.getApiUrl('publishBaseUrl', DEFAULT_API_URLS.publishBaseUrl);
      const serverConfigApiUrl = this.getApiUrl('serverConfigBaseUrl', DEFAULT_API_URLS.serverConfigBaseUrl);
      this.fetchServerApiUrl = `${serverConfigApiUrl}GetAllServerConfig`;
      this.pubEnable = true;
      this.metaData = [];
      this.scheduleTime = '';
      this.step = 0;

      if (this.model.metaData) {
        this.metaData = [{
          id: this.model.metaData.id,
          userEmail: this.model.metaData.userEmail,
          type: this.model.metaData.type
        }];
        this.fetchServerConfigs();
        return;
      }

      if (Array.isArray(this.model.data) && this.model.data.length) {
        this.metaData = this.model.data.map((item) => ({
          id: item.id,
          type: item.type,
          userEmail: item.user ?? item.userEmail
        }));
      } else {
        this.metaData = [this.getRouteMetaData()];
      }

      if (this.model.server) {
        this.getSelected(this.model.server);
        this.publishProcess();
      } else {
        this.fetchServerConfigs();
      }
    } catch (e) {
      this.showError(e);
    }
  }

  getApiUrl(alias, fallback) {
    const configuredUrls = this.model?.apiUrls ?? window.SyncMasterApiUrls ?? window.syncMasterApiUrls ?? {};
    return configuredUrls[alias] ?? fallback;
  }

  getRouteMetaData() {
    const search = new URLSearchParams(window.location.search);
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const id = search.get('id') ?? search.get('key') ?? pathParts[pathParts.length - 1] ?? '';
    const type = search.get('section') ?? search.get('type') ?? pathParts[pathParts.length - 2] ?? '';

    return { id, type };
  }

  async getAuthHeaders() {
    try {
      if (!this.authContext && typeof this.getContext === 'function') {
        this.authContext = await this.getContext(UMB_AUTH_CONTEXT);
      }

      const token = await this.authContext?.getLatestToken?.();
      return token ? { Authorization: `Bearer ${token}` } : {};
    } catch {
      return {};
    }
  }

  async requestJson(url, options = {}) {
    const headers = {
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(await this.getAuthHeaders()),
      ...(options.headers ?? {})
    };

    const response = await fetch(url, {
      credentials: 'include',
      ...options,
      headers,
      body: this.normalizeBody(options.body)
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || `${response.status} ${response.statusText}`);
    }

    if (response.status === 204) {
      return undefined;
    }

    const text = await response.text();
    if (!text) {
      return undefined;
    }

    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }

  normalizeBody(body) {
    if (body === undefined || body === null || typeof body === 'string' || body instanceof FormData) {
      return body;
    }

    return JSON.stringify(body);
  }

  showError(e) {
    this.showMedia = false;
    this.showDomain = false;
    this.showDocType = false;
    this.showDataType = false;
    this.showServer = false;
    this.showChild = false;
    this.showSchedule = false;
    this.showReport = false;
    this.showNode = false;
    this.showFile = false;
    this.showTemplate = false;
    this.loader = false;
    this.showLoader = false;
    this.errorShow = true;
    this.errText = this.formatError(e);
    this.pubButtonHidden = true;
  }

  formatError(error) {
    if (!error) {
      return 'Unknown error';
    }

    if (typeof error === 'string') {
      return error;
    }

    return error.message ?? JSON.stringify(error);
  }

  datePickerChange(selectedDates) {
    try {
      this.scheduleTime = selectedDates?.[0] ?? '';
    } catch (e) {
      this.showError(e);
    }
  }

  clearPublishDate() {
    this.scheduleTime = '';
  }

  async fetchServerConfigs() {
    try {
      this.showServer = true;
      this.showLoader = true;
      this.errorShow = false;
      this.servers = await this.requestJson(this.fetchServerApiUrl) ?? [];
      this.serverAuthenticationList = {};

      await Promise.all(this.servers.map(async (server) => {
        try {
          const url = `/Umbraco/PublishContent/publish/HeartBeatSingle?${new URLSearchParams({ url: server.url })}`;
          const status = await this.requestJson(url);
          this.serverAuthenticationList = {
            ...this.serverAuthenticationList,
            [server.alias]: status
          };
        } catch {
          this.serverAuthenticationList = {
            ...this.serverAuthenticationList,
            [server.alias]: 'Unavailable'
          };
        }
      }));
    } catch (error) {
      this.showError(error);
    } finally {
      this.showLoader = false;
    }
  }

  getSelected(val) {
    try {
      if (this.selectSite && this.selectSite.alias === val.alias) {
        this.selectSite = null;
        this.pubEnable = true;
        this.showChild = false;
        this.showSchedule = false;
        this.backgroundProcess = false;
        this.dicofSett = [];
        this.desc = '';
        return;
      }

      this.selectSite = val;
      this.pubEnable = false;
      this.showChild = true;
      this.showSchedule = false;
      this.backgroundProcess = false;
      this.includeParent = false;
      this.dicofSett = [];

      if (val.sendSettings?.includeChildren) {
        this.dicofSett = [
          ...this.dicofSett,
          'Will also sync content configuration such as host name settings'
        ];
        this.checkChilds();
      }

      if (val.sendSettings?.includeAncestors) {
        this.includeParent = true;
      }

      if (val.sendSettings?.includeDependencies) {
        this.dicofSett = [
          ...this.dicofSett,
          'Will also sync settings such as document types and data types'
        ];
      }

      if (val.sendSettings?.includeFiles) {
        this.dicofSett = [
          ...this.dicofSett,
          'Will also sync files such as views, js, and css files'
        ];
      }

      if (val.publisherSettings?.canSchedule) {
        this.showSchedule = true;
      }

      if (val.publisher === 'background') {
        this.backgroundProcess = true;
      }

      this.desc = `Push ${this.metaData[0]?.type ?? ''} to ${this.selectSite.name}`;
    } catch (e) {
      this.showError(e);
    }
  }

  async checkChilds() {
    try {
      const nodeids = this.metaData.map((item) => item.id);
      const body = {
        Ids: nodeids,
        Type: this.metaData[0]?.type
      };

      const data = await this.requestJson(`${this.apiUrl}CheckChildMediaNodeById`, {
        method: 'POST',
        body
      });

      if (data) {
        this.showChild = true;
        this.enableChild = true;
        this.includeChild = true;
        this.parentID = data;
      } else {
        this.enableChild = false;
        this.includeChild = false;
      }
    } catch (e) {
      this.showError(e);
    }
  }

  childSetChange() {
    this.addChild = !this.addChild;
    this.disableItem = !this.disableItem;
  }

  includeItems() {
    this.deleteItems = !this.deleteItems;
  }

  restrpntChange() {
    this.restorePoint = !this.restorePoint;
  }

  async publishProcess() {
    try {
      this.step += 1;
      const dataX = this.getPublishPayload();

      switch (this.step) {
        case 1:
          if (this.metaData !== undefined) {
            await this.collectallContent();
          }
          break;
        case 2:
          await this.findDifferencesStep(dataX);
          break;
        case 3:
          await this.updateStep(dataX);
          break;
        default:
          break;
      }
    } catch (e) {
      this.showError(e);
    }
  }

  getPublishPayload() {
    return {
      Item: this.metaData[0]?.type,
      AllNodeKeys: this.allNodes,
      UserEmail: this.metaData[0]?.userEmail,
      Url: this.selectSite?.url?.replace('https', 'http'),
      ServerKey: this.selectSite?.key,
      ScheduleTime: this.scheduleTime,
      DocTypeIds: this.filterContents(this.docTypeNeedToPublish),
      NodesIds: this.filterContents(this.nodesNeedToPublish),
      MediaIds: this.filterContents(this.mediaNeedToPublish),
      DomainIds: this.filterContents(this.domainsNeedToPublish),
      DataTypeIds: this.filterContents(this.dataTypeNeedToPublish),
      NodediffObjects: this.nodesNeedToPublish,
      MediadiffObjects: this.mediaNeedToPublish,
      DocTypediffObjects: this.docTypeNeedToPublish,
      DomaindiffObjects: this.domainsNeedToPublish,
      DataTypediffObjects: this.dataTypeNeedToPublish,
      FilediffObjects: this.fileOnlyChanges,
      FileIds: this.filesNeedToPublish,
      ServerConfig: this.selectSite,
      RestorePoint: this.restorePoint,
      RequestUrl: window.location.origin
    };
  }

  async findDifferencesStep(dataX) {
    this.pubEnable = true;

    if (this.backgroundProcess && this.scheduleTime) {
      this.hideAll();
      this.loader = true;
      this.pubButtonHidden = true;
      dataX.ScheduleTime = this.scheduleTime;

      const response = await this.findDifferences(dataX);
      if (!this.isEmptyObject(response.data)) {
        this.FindDiff(response, true, this.selectSite.url);
        if (!this.hasScheduled) {
          await this.requestJson(`${this.apiUrl}SetBackgroundItem`, {
            method: 'POST',
            body: dataX
          });
          this.myStyleObj = {
            'margin-top': '84px',
            background: '#c5e7d3'
          };
          this.showReport = true;
          this.scheduleView = true;
          this.loader = false;
        } else {
          this.loader = false;
        }
      } else {
        this.noChange();
      }

      this.pubEnable = false;
      return;
    }

    if (this.backgroundProcess) {
      this.hideAll();
      this.stage1Hidden = true;
      this.desc = 'Details of what will change';
      this.title = 'Report';
      this.loader = true;
      dataX.ProcessType = 'realtime';

      const response = await this.findDifferences(dataX);
      if (!this.isEmptyObject(response.data)) {
        this.FindDiff(response, false, this.selectSite.url);
        if (!this.hasScheduled) {
          await this.publishProcess();
        } else {
          this.loader = false;
          this.showReport = true;
        }
      } else {
        this.noChange();
      }

      this.pubEnable = false;
      return;
    }

    this.hideAll();
    this.stage1Hidden = true;
    this.desc = 'Details of what will change';
    this.title = 'Report';
    this.loader = true;

    const response = await this.findDifferences(dataX);
    this.myStyleObj = {
      'margin-top': '84px',
      background: '#fff'
    };
    this.loader = false;
    this.showReport = true;
    this.FindDiff(response, true, this.selectSite.url);
    this.pubEnable = false;
  }

  async findDifferences(dataX) {
    const data = await this.requestJson(`${this.apiUrl}FindDifferences`, {
      method: 'POST',
      body: dataX
    });

    return { data };
  }

  async updateStep(dataX) {
    this.pubEnable = true;
    this.hideAll();
    this.loader = true;
    this.desc = `Push to ${this.selectSite.name}`;
    this.title = 'Processing..';
    this.pubButtonHidden = true;

    await this.requestJson(`${this.apiUrl}Update`, {
      method: 'POST',
      body: dataX
    });

    if (this.deleteItems && this.parentID) {
      await this.requestJson(`${this.apiUrl}DeleteNode`, {
        method: 'POST',
        body: {
          Id: this.parentID,
          Url: this.selectSite.url.replace('https', 'http'),
          Item: this.metaData[0]?.type
        }
      });
    }

    this.completeMsg(this.selectSite.url);
    this.pubEnable = false;
  }

  async collectallContent() {
    this.allNodes = [];
    const nodeids = this.metaData.map((item) => item.id);
    const body = {
      Url: this.selectSite.url,
      Ids: nodeids,
      Type: this.metaData[0]?.type,
      Children: this.addChild && this.includeChild,
      Parent: this.includeParent,
      IsPull: false
    };

    try {
      this.allNodes = await this.requestJson(`${this.apiUrl}CollectChildMediaNodeById`, {
        method: 'POST',
        body
      }) ?? [];
      await this.publishProcess();
    } catch (error) {
      this.showError(error);
    }
  }

  hideAll() {
    this.showReport = false;
    this.showNode = false;
    this.showMedia = false;
    this.showDomain = false;
    this.showDocType = false;
    this.showDataType = false;
    this.showFile = false;
    this.showTemplate = false;
    this.changeDet = false;
    this.showServer = false;
    this.showChild = false;
    this.restrpoint = false;
  }

  FindDiff(response, show) {
    try {
      this.nodesNeedToPublish = [];
      this.docTypeNeedToPublish = [];
      this.domainsNeedToPublish = [];
      this.dataTypeNeedToPublish = [];
      this.filesNeedToPublish = [];
      this.fileDifference = [];
      this.fileOnlyChanges = [];
      this.templatesChanges = [];
      this.nodeChanges = [];
      this.mediaChanges = [];
      this.domainChanges = [];
      this.docTypeChanges = [];
      this.dataTypeChanges = [];
      this.noChangeView = false;
      this.scheduleView = false;
      this.uCount = 0;
      this.rCount = 0;
      this.totalChanges = 0;
      this.updateText = '';
      this.deleteText = '';

      if (response.data?.Scheduled) {
        this.showReport = true;
        this.hasScheduled = true;
        this.pubButtonHidden = true;
      }

      if (response.data?.Child) {
        this.changeDet = true;
        const mediaType = response.data.Child.filter((obj) => obj.Section === 'media');
        const nodeType = response.data.Child.filter((obj) => obj.Section === 'content');

        if (mediaType.length) {
          if (show) this.showMedia = true;
          this.mediaChanges = this.filterContents(mediaType);
          this.mediaNeedToPublish = mediaType;
          this.updateCount(mediaType);
        }

        if (nodeType.length) {
          if (show) this.showNode = true;
          this.nodeChanges = this.filterContents(nodeType);
          this.nodesNeedToPublish = nodeType;
          this.updateCount(nodeType);
        }
      }

      if (response.data?.Settings) {
        this.changeDet = true;
        const docType = response.data.Settings.filter((obj) => obj.Section === 'docType');
        const domain = response.data.Settings.filter((obj) => obj.Section === 'domain');
        const dataType = response.data.Settings.filter((obj) => obj.Section === 'dataType');

        if (docType.length) {
          if (show) this.showDocType = true;
          this.docTypeChanges = this.filterContents(docType);
          this.docTypeNeedToPublish = docType;
          this.updateCount(docType);
        }

        if (domain.length) {
          if (show) this.showDomain = true;
          this.domainAllDiff = domain;
          this.domainChanges = domain;
          this.domainsNeedToPublish = domain;
          this.updateCount(domain);
        }

        if (dataType.length) {
          if (show) this.showDataType = true;
          this.dataTypeChanges = this.filterContents(dataType);
          this.dataTypeNeedToPublish = dataType;
          this.updateCount(dataType);
        }
      }

      if (response.data?.Files) {
        this.changeDet = true;
        this.fileAllDiff = response.data.Files;
        const templates = response.data.Files.filter((obj) => obj.PropType === 'template');
        const stylesheets = response.data.Files.filter((obj) => obj.PropType === 'css');
        const scripts = response.data.Files.filter((obj) => obj.PropType === 'js');
        this.filesNeedToPublish = [];

        if (templates.length) {
          if (show) this.showTemplate = true;
          this.filesNeedToPublish = templates;
          this.templatesChanges = this.filterContents(templates);
          this.updateCount(templates);
        }

        if (stylesheets.length) {
          if (show) this.showFile = true;
          this.fileOnlyChanges = this.filterContents(stylesheets);
          this.filesNeedToPublish = this.filesNeedToPublish.concat(stylesheets);
          this.updateCount(stylesheets);
        }

        if (scripts.length) {
          if (show) this.showFile = true;
          this.fileOnlyChanges = this.filterContents(scripts);
          this.filesNeedToPublish = this.filesNeedToPublish.concat(scripts);
          this.updateCount(scripts);
        }
      } else if (!this.changeDet) {
        this.noChange();
      }
    } catch (e) {
      this.showError(e);
    }
  }

  noChange() {
    this.myStyleObj = {
      'margin-top': '84px',
      background: '#c5e7d3'
    };

    this.loader = false;
    this.showReport = true;
    this.noChangeView = true;
    this.pubButtonHidden = true;
  }

  filterContents(item) {
    if (!Array.isArray(item)) {
      return [];
    }

    return item.filter((value, index, self) =>
      index === self.findIndex((candidate) => candidate.Node === value.Node)
    );
  }

  completeMsg(url) {
    try {
      this.desc = `: [${url}/umbraco]`;
      this.title = `${this.selectSite.name} complete`;

      if (this.updateText.includes('items')) {
        this.updateText = this.updateText.replace('will be', 'were');
      } else if (this.updateText.includes('item')) {
        this.updateText = this.updateText.replace('will be', 'was');
      }

      if (this.deleteText) {
        this.deleteText = this.deleteText.replace('items will be deleted', 'items were deleted');
        this.deleteText = this.deleteText.replace('item will be deleted', 'item was deleted');
      }

      if (this.docTypeNeedToPublish?.length) {
        this.docTypeChanges = this.markAsComplete(this.docTypeChanges);
        this.showDocType = true;
      }

      if (this.nodesNeedToPublish?.length) {
        this.nodeChanges = this.markAsComplete(this.nodeChanges);
        this.showNode = true;
      }

      if (this.mediaNeedToPublish?.length) {
        this.mediaNeedToPublish = this.markAsComplete(this.mediaNeedToPublish);
        this.mediaChanges = this.markAsComplete(this.mediaChanges);
        this.showMedia = true;
      }

      if (this.domainsNeedToPublish?.length) {
        this.domainChanges = this.markAsComplete(this.domainChanges);
        this.showDomain = true;
      }

      if (this.dataTypeNeedToPublish?.length) {
        this.dataTypeChanges = this.markAsComplete(this.dataTypeChanges);
        this.showDataType = true;
      }

      if (this.filesNeedToPublish?.length) {
        this.fileOnlyChanges = this.markAsComplete(this.fileOnlyChanges);
        this.showFile = true;

        if (this.templatesChanges?.length) {
          this.templatesChanges = this.markAsComplete(this.templatesChanges);
          this.showTemplate = true;
        }
      }

      this.loader = false;
      this.showReport = true;
      this.changeDet = true;
    } catch (e) {
      this.showError(e);
    }
  }

  markAsComplete(items) {
    return (items ?? []).map((item) => ({
      ...item,
      Nodeactionicon: 'icon-check',
      Nodeactioniconcolor: { color: 'green' }
    }));
  }

  updateCount(value) {
    try {
      const filteredValue = this.filterContents(value);
      const updateItem = filteredValue.filter((obj) => obj.Nodeaction === 'Update');
      const createItem = filteredValue.filter((obj) => obj.Nodeaction === 'Create');
      const removeItem = filteredValue.filter((obj) => obj.Nodeaction === 'Remove');

      this.uCount += updateItem.length + createItem.length;
      this.rCount += removeItem.length;

      this.updateText = this.uCount > 1
        ? `${this.uCount} items will be updated`
        : `${this.uCount} item will be updated`;

      if (this.rCount > 0) {
        this.deleteText = this.rCount > 1
          ? `${this.rCount} items will be deleted`
          : `${this.rCount} item will be deleted`;
      }

      this.totalChanges = this.uCount + this.rCount;
    } catch (e) {
      this.showError(e);
    }
  }

  async showDetail(type, item) {
    try {
      let view = '';
      let mediaType = {};
      let detail = [];

      if (item === 'Schedule') {
        detail = this.nodesNeedToPublish;
        view = '/App_Plugins/syncMaster/backoffice/view/shownodediff.html';
      }

      if (this.nodesNeedToPublish.length && item === 'Content') {
        detail = this.nodesNeedToPublish.filter((obj) => {
          if (obj.Node === type) {
            view = '/App_Plugins/syncMaster/backoffice/view/shownodediff.html';
            return obj;
          }
          return false;
        });
      }

      if (this.mediaNeedToPublish?.length && item === 'Media') {
        detail = this.mediaNeedToPublish.filter((obj) => {
          if (obj.Node === type) {
            view = '/App_Plugins/syncMaster/backoffice/view/shownodediff.html';
            mediaType = {
              type: 'media',
              lcordinates: obj.LocalCordinates,
              rcordinates: obj.RemoteCordinates
            };
            return obj;
          }
          return false;
        });
      }

      if (this.domainsNeedToPublish?.length && item === 'Domain') {
        detail = this.domainsNeedToPublish.filter((obj) => {
          if (obj.Node === type) {
            view = '/App_Plugins/syncMaster/backoffice/view/showdomaindiff.html';
            return obj;
          }
          return false;
        });
      }

      if (this.docTypeChanges?.length && item === 'ContentType') {
        detail = this.docTypeChanges.filter((obj) => {
          if (obj.Node === type) {
            view = '/App_Plugins/syncMaster/backoffice/view/showdomaindiff.html';
            return obj;
          }
          return false;
        });
      }

      if (this.dataTypeNeedToPublish.length && item === 'DataType') {
        detail = this.dataTypeNeedToPublish.filter((obj) => {
          if (obj.Node === type) {
            view = '/App_Plugins/syncMaster/backoffice/view/showdomaindiff.html';
            return obj;
          }
          return false;
        });
      }

      if (this.filesNeedToPublish.length && item === 'Template') {
        detail = this.filesNeedToPublish.filter((obj) => {
          if (obj.Node === type) {
            view = '/App_Plugins/syncMaster/backoffice/view/showdomaindiff.html';
            return obj;
          }
          return false;
        });
      }

      this.detailDialog = {
        data: detail,
        node: mediaType,
        title: 'Create',
        view
      };
    } catch (e) {
      this.showError(e);
    }
  }

  isEmptyObject(value) {
    if (value === null || value === undefined) {
      return true;
    }

    if (Array.isArray(value)) {
      return value.length === 0;
    }

    if (typeof value === 'object') {
      return Object.keys(value).length === 0;
    }

    return !value;
  }

  close() {
    if (typeof this.model?.close === 'function') {
      this.model.close();
      return;
    }

    this._rejectModal?.();
  }

  onScheduleInput(event) {
    const value = event.target.value;
    this.datePickerChange(value ? [new Date(value)] : []);
  }

  toggleSection(itemid) {
    const current = this.sectionExpanded[itemid] ?? true;
    this.sectionExpanded = {
      ...this.sectionExpanded,
      [itemid]: !current
    };
  }

  getInlineStyle(styleObject) {
    return Object.entries(styleObject ?? {})
      .map(([key, value]) => `${key}: ${value}`)
      .join('; ');
  }

  render() {
    return html`
      ${this.renderStyles()}
      <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700;900&display=swap" rel="stylesheet">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
      <div id="pubEditor">
        <div class="custom-backoffice">
          <form name="mySectionForm" novalidate>
            <div class="umb-editor-view">
              <div class="modal-header" style="border-top-left-radius: 0px;">
                <h5 class="modal-title" style="color:white;">${this.title}</h5>
              </div>
              <div data-element="editor-header" class="umb-editor-header umb-panel-header">
                <div class="umb-panel-header-content-wrapper" style="padding: 10px;">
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
                    ${this.errorShow ? this.renderError() : nothing}
                    <div class="modal-body maxheight-auto modal-bg umb-scrollable" style="margin-top: 20px; padding-bottom: 100vh;">
                      ${this.showServer ? this.renderServerSelection() : nothing}
                      ${this.restrpoint ? this.renderRestorePoint() : nothing}
                      ${this.showReport ? this.renderReport() : nothing}
                      ${this.showNode ? this.renderPost(this.nodeChanges, this.nodeChanges.length, this.allNodes.length, 'Content') : nothing}
                      ${this.showMedia ? this.renderPost(this.mediaChanges, this.mediaChanges.length, this.allNodes.length, 'Media') : nothing}
                      ${this.showDomain ? this.renderPost(this.domainChanges, this.domainChanges.length, this.allNodes.length, 'Domain') : nothing}
                      ${this.showDocType ? this.renderPost(this.docTypeChanges, this.docTypeChanges.length, this.countDocType, 'ContentType') : nothing}
                      ${this.showDataType ? this.renderPost(this.dataTypeChanges, this.dataTypeChanges.length, this.countDataType, 'DataType') : nothing}
                      ${this.showTemplate ? this.renderPost(this.templatesChanges, this.templatesChanges.length, this.countTemplate, 'Template') : nothing}
                      ${this.showFile ? this.renderPost(this.fileOnlyChanges, this.fileOnlyChanges.length, this.countOnlyFiles, 'File') : nothing}
                      ${this.loader ? html`<div class="loader"></div>` : nothing}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            ${this.model?.infiniteMode === false ? nothing : this.renderFooter()}
          </form>
        </div>
      </div>
      ${this.renderDetailDialog()}
    `;
  }

  renderError() {
    return html`
      <div style="display: flex; gap: 9px;" class="error-alert p-3">
        <div style="display: flex; gap: 9px;">
          <div>
            <i class="icon-application-error" style="color: #a70d0d; font-size: xx-large;"></i>
          </div>
          <div>
            <div class="umb-box-header-title" style="color: white;">
              <h4 class="black">Error : Something went wrong :(</h4>
            </div>
            <div class="umb-box-header-description black" style="margin-top: 7px;">
              <span class="h6">Error details :- ${this.errText}.</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderServerSelection() {
    return html`
      <div class="syncmstr-form-group">
        <div class="card syncmstr-rem-m-1-5">
          <h5>Select a target</h5>
          <p class="m-0 light-text">Choose where to publish Content</p>
          <hr class="syncmstr-rem">
          <h5>Servers</h5>
          <div
            class="syncmstr-row"
            style="justify-content: space-between; margin-right: -15px; margin-left: -15px; ${this.stage1Hidden ? 'display: none;' : ''}"
            id="stage1">
            <input type="text" id="urlAddress" align="left" style="display:none">
            ${this.servers.map((server) => this.renderServer(server))}
            ${!this.servers.length && !this.showLoader ? html`<div><h6>No server added for publish</h6></div>` : nothing}
          </div>
        </div>
        ${this.showChild ? this.renderChildSettings() : nothing}
      </div>
    `;
  }

  renderServer(server) {
    const isAuthorized = this.serverAuthenticationList[server.alias] === 'Authorized';
    const isSelected = this.selectSite && this.selectSite.alias === server.alias;

    return html`
      <div class="flex server-item syncmstr-form-group" style="margin-top: 0px; position: relative; padding-left: 11px; padding-right: 11px; width: 12.5rem;">
        <div class="flex syncmstr-round-border syncmstr-align-items-center syncmstr-justify-content-between gap-1 w-100 shadow-sm rounded-lg position-relative syncmstr-rem-1 ${isAuthorized ? 'active' : 'disabled'}">
          ${this.showLoader ? html`<div class="loading-overlay"><div class="loading"></div></div>` : nothing}
          <div class="avatar syncmstr-m-0"><i class="${server.icon ?? ''}"></i></div>
          <div class="flex syncmstr-justify-end syncmstr-align-items-start flex-grow-1">
            <div class="item-name">
              <p>${server.name}</p>
              <span class="d-flex align-items-center ${isAuthorized ? 'availble' : 'unavailble'}">
                <i class="fas fa-circle"></i>
                ${isAuthorized ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <input
              type="checkbox"
              class="form-check"
              .checked=${Boolean(isSelected)}
              .disabled=${!isAuthorized}
              style="margin-left: 17%;"
              @click=${() => this.getSelected(server)}>
          </div>
        </div>
      </div>
    `;
  }

  renderChildSettings() {
    return html`
      <div>
        <div class="card">
          <h5>${this.selectSite?.name}: Settings</h5>
          <p class="m-0 light-text">Push ${this.metaData[0]?.type ?? 'Undefined'} to ${this.selectSite?.name}</p>
          <hr class="syncmstr-rem">
          ${this.includeChild ? html`
            <div>
              <div class="flex syncmstr-align-items-start">
                <input
                  type="checkbox"
                  class="form-check scale-1 mt-2"
                  .checked=${this.addChild}
                  @change=${() => this.childSetChange()}>
                <div class="block syncmstr-ml-3">
                  <h5 class="syncmstr-mt-0">Include Children</h5>
                  <p class="m-0 light-text">Include the children of the selected item</p>
                </div>
              </div>
              <hr class="syncmstr-rem">
              <div class="flex syncmstr-align-items-start ${this.disableItem ? 'div-disabled' : ''}">
                <input
                  type="checkbox"
                  class="form-check scale-1 mt-2"
                  .checked=${this.deleteItems}
                  @change=${() => this.includeItems()}>
                <div class="block syncmstr-ml-3">
                  <h5 class="syncmstr-mt-0">Delete Missing Items</h5>
                  <p class="m-0 light-text">Remove any items on the target site that are not children of the selected item</p>
                </div>
              </div>
            </div>
          ` : nothing}
          ${!this.enableChild ? html`<div><label>This item has no children to sync</label></div>` : nothing}
          ${this.showSchedule ? html`
            <div>
              <hr class="syncmstr-rem">
              <div class="d-flex justify-content-between align-items-center">
                <div class="d-block">
                  <h5>Schedule</h5>
                  <p class="m-0 light-text">choose when your content is published</p>
                </div>
                ${this.renderDatepicker()}
              </div>
            </div>
          ` : nothing}
          <hr class="syncmstr-rem">
          ${this.dicofSett.map((item) => html`<div><p class="m-0 light-text">${item}</p></div>`)}
        </div>
      </div>
    `;
  }

  renderDatepicker() {
    return html`
      <div class="syncmstr-datepicker">
        <input
          type="datetime-local"
          class="form-control"
          .value=${this.scheduleTime ? this.toDateTimeLocalValue(this.scheduleTime) : ''}
          @change=${(event) => this.onScheduleInput(event)}>
        ${this.scheduleTime ? html`
          <button type="button" class="edit-modal-cancel syncmstr-clear-date" @click=${() => this.clearPublishDate()}>Clear</button>
        ` : nothing}
      </div>
    `;
  }

  toDateTimeLocalValue(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '';
    }

    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 16);
  }

  renderRestorePoint() {
    return html`
      <div style="display: flex; gap: 9px; background: white; margin-bottom: 18px; border: 0px;" class="mt-0 syncmstr-card syncmstr-m-0">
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
                There are one or more changes in this request that will affect the settings of the site.<br><br>
                Changing settings can lead to content loss or other site issues. To prevent this, consider creating a restore point to revert any changes.
              </b>
            </span>
            <hr class="syncmstr-rem syncmstr-mb-0">
            <div>
              <div class="flex syncmstr-align-items-baseline">
                <input
                  type="checkbox"
                  class="form-check scale-1 mt-2"
                  .checked=${this.restorePoint}
                  @change=${() => this.restrpntChange()}>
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
    return html`
      <div style="${this.getInlineStyle(this.myStyleObj)}" class="syncmstr-m-0">
        ${this.noChangeView ? html`
          <div style="display: flex; gap: 9px; padding: 10px;" class="mt-3 mb-3 p-3">
            <div style="margin: auto;">
              <i class="icon-locate" style="color: green;font-size: xx-large;"></i>
            </div>
            <div>
              <div class="umb-box-header-title"><span>No changes detected</span></div>
              <div class="umb-box-header-description" style="margin-top: 7px;">
                <span>It looks like everything is already in sync between these servers, so you don't need to do anything.</span>
              </div>
            </div>
          </div>
        ` : nothing}
        ${this.hasScheduled ? html`
          <div style="display: flex; gap: 9px; background: white; padding: 13px;" class="mt-3 mb-3 p-3">
            <div style="margin: auto;">
              <i class="icon-calendar-alt" style="color: orange;font-size: xxx-large;"></i>
            </div>
            <div>
              <div class="umb-box-header-title"><span>Scheduled Item</span></div>
              <div class="umb-box-header-description" style="margin-top: 7px;">
                <span>It looks like the content is already scheduled for publishing, so you can only publish new changes after canceling the schedule.</span>
              </div>
            </div>
          </div>
        ` : nothing}
        ${!this.noChangeView && !this.scheduleView && !this.hasScheduled ? html`
          <div class="changes-info">
            <div class="info-head">
              <h6>${this.totalChanges} changes Detected</h6>
            </div>
            <div class="changes-items">
              <i class="fas fa-pen"></i>
              <p>${this.updateText}</p>
              ${this.deleteText?.length ? html`
                <div class="changes-items">
                  <span>|</span>
                  <i class="fas fa-trash-alt"></i>
                  <p>${this.deleteText}</p>
                </div>
              ` : nothing}
            </div>
          </div>
        ` : nothing}
        ${this.scheduleView ? html`
          <div style="display: flex; gap: 9px; padding: 10px;">
            <div style="margin: auto;">
              <i class="icon-check" style="color: green; font-size: 58px;"></i>
            </div>
            <div>
              <div class="umb-box-header-title"><span>Items scheduled</span></div>
              <div class="umb-box-header-description" style="margin-top: 7px;">
                <span>Your items have been scheduled for push to ${this.selectSite?.name}. You can view their status in the publishing queue dashboard.</span>
              </div>
            </div>
          </div>
        ` : nothing}
      </div>
    `;
  }

  renderPost(array, changecount, totalcount, itemid) {
    if (!array?.length) {
      return nothing;
    }

    const expanded = this.sectionExpanded[itemid] ?? true;

    return html`
      <div class="syncmstr-diff-card card post" data-itemid="${itemid}">
        <div class="syncmstr-diff-header" @click=${() => this.toggleSection(itemid)}>
          <div>
            <h5>${itemid}</h5>
            <p class="m-0 light-text">${changecount} change${changecount === 1 ? '' : 's'}${totalcount ? html` of ${totalcount}` : nothing}</p>
          </div>
          <button type="button" class="edit-modal-cancel">${expanded ? 'Collapse' : 'Expand'}</button>
        </div>
        ${expanded ? html`
          <div class="syncmstr-diff-table-wrap">
            <table class="syncmstr-diff-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Action</th>
                  <th>Section</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                ${array.map((item) => html`
                  <tr>
                    <td>${item.Node ?? item.Name ?? item.Alias ?? '-'}</td>
                    <td>
                      ${item.Nodeactionicon ? html`<i class="${item.Nodeactionicon}" style="${this.getInlineStyle(item.Nodeactioniconcolor)}"></i>` : nothing}
                      ${item.Nodeaction ?? '-'}
                    </td>
                    <td>${item.Section ?? item.PropType ?? itemid}</td>
                    <td>
                      <button
                        type="button"
                        class="syncmstr-link-button"
                        @click=${(event) => {
                          event.stopPropagation();
                          this.showDetail(item.Node, itemid);
                        }}>
                        View
                      </button>
                    </td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
        ` : nothing}
      </div>
    `;
  }

  renderFooter() {
    return html`
      <div class="umb-editor-footer" style="position:fixed">
        <div class="umb-editor-footer-content-right">
          <button
            type="button"
            class="edit-modal-cancel"
            label-key="general_close"
            shortcut="esc"
            @click=${() => this.close()}>
            Close
          </button>
          ${this.pubButtonHidden ? nothing : html`
            <button
              type="button"
              class="btn-main ml-2 ${this.pubEnable ? 'div-disabled' : ''}"
              shortcut="enter"
              id="pub-Button"
              value="Publish to server"
              .disabled=${this.pubEnable}
              @click=${() => this.publishProcess()}>
              Publish to Server
            </button>
          `}
        </div>
      </div>
    `;
  }

  renderDetailDialog() {
    if (!this.detailDialog) {
      return nothing;
    }

    const data = this.detailDialog.data ?? [];

    return html`
      <div class="syncmstr-modal-backdrop" @click=${() => { this.detailDialog = null; }}>
        <div class="syncmstr-modal-dialog" @click=${(event) => event.stopPropagation()}>
          <div class="syncmstr-modal-header">
            <h4>${this.detailDialog.title}</h4>
            <button type="button" class="edit-modal-cancel" @click=${() => { this.detailDialog = null; }}>Close</button>
          </div>
          <div class="syncmstr-modal-body">
            ${this.detailDialog.node?.type === 'media' ? html`
              <div class="syncmstr-coordinate-box">
                <strong>Media coordinates</strong>
                <pre>${JSON.stringify(this.detailDialog.node, null, 2)}</pre>
              </div>
            ` : nothing}
            ${data.length ? data.map((item) => this.renderDetailItem(item)) : html`<p>No detail data was returned.</p>`}
          </div>
        </div>
      </div>
    `;
  }

  renderDetailItem(item) {
    return html`
      <div class="syncmstr-detail-item">
        <h5>${item.Node ?? item.Name ?? item.Alias ?? 'Detail'}</h5>
        <table class="syncmstr-diff-table">
          <tbody>
            ${Object.entries(item).map(([key, value]) => html`
              <tr>
                <th>${key}</th>
                <td>${this.renderValue(value)}</td>
              </tr>
            `)}
          </tbody>
        </table>
      </div>
    `;
  }

  renderValue(value) {
    if (value === null || value === undefined) {
      return html`<span>-</span>`;
    }

    if (typeof value === 'object') {
      return html`<pre>${JSON.stringify(value, null, 2)}</pre>`;
    }

    return html`<span>${String(value)}</span>`;
  }

  renderStyles() {
    return html`
      <style>
        #pubEditor {
          font-family: "Roboto", Arial, sans-serif;
          color: #1f1f1f;
        }

        .modal-header {
          background: #1b264f;
          padding: 12px 16px;
        }

        .modal-title,
        .umb-panel-header-name {
          margin: 0;
          font-weight: 600;
        }

        .umb-editor-header {
          background: #fff;
          border-bottom: 1px solid #e9e9eb;
        }

        .umb-panel-header-locked-description,
        .light-text {
          color: #68676f;
        }

        .modal-body {
          padding: 16px;
        }

        .card,
        .syncmstr-card,
        .syncmstr-diff-card {
          background: #fff;
          border: 1px solid #e9e9eb;
          border-radius: 6px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          margin-bottom: 18px;
          padding: 16px;
        }

        .syncmstr-row,
        .flex {
          display: flex;
          flex-wrap: wrap;
        }

        .syncmstr-align-items-center,
        .align-items-center {
          align-items: center;
        }

        .syncmstr-align-items-start {
          align-items: flex-start;
        }

        .syncmstr-align-items-baseline {
          align-items: baseline;
        }

        .syncmstr-justify-content-between {
          justify-content: space-between;
        }

        .syncmstr-justify-end {
          justify-content: flex-end;
        }

        .gap-1 {
          gap: 0.5rem;
        }

        .w-100 {
          width: 100%;
        }

        .flex-grow-1 {
          flex-grow: 1;
        }

        .syncmstr-round-border {
          border: 1px solid #d8d7dd;
          border-radius: 8px;
          min-height: 96px;
          padding: 12px;
        }

        .syncmstr-round-border.active {
          border-color: #2bc37c;
        }

        .syncmstr-round-border.disabled {
          opacity: 0.65;
        }

        .avatar {
          align-items: center;
          background: #f3f3f5;
          border-radius: 100%;
          display: flex;
          height: 42px;
          justify-content: center;
          width: 42px;
        }

        .item-name p {
          font-weight: 600;
          margin: 0 0 4px;
        }

        .availble {
          color: #108043;
          gap: 5px;
        }

        .unavailble {
          color: #a70d0d;
          gap: 5px;
        }

        .form-check {
          cursor: pointer;
        }

        .div-disabled {
          opacity: 0.5;
          pointer-events: none;
        }

        .syncmstr-ml-3 {
          margin-left: 1rem;
        }

        .syncmstr-mt-0 {
          margin-top: 0;
        }

        .syncmstr-rem {
          border: 0;
          border-top: 1px solid #eee;
          margin: 1rem 0;
        }

        .loading-overlay {
          align-items: center;
          background: rgba(255, 255, 255, 0.7);
          bottom: 0;
          display: flex;
          justify-content: center;
          left: 0;
          position: absolute;
          right: 0;
          top: 0;
          z-index: 2;
        }

        .loading,
        .loader {
          animation: syncmstr-spin 0.8s linear infinite;
          border: 4px solid #eee;
          border-radius: 50%;
          border-top-color: #1b264f;
          height: 28px;
          width: 28px;
        }

        .loader {
          margin: 24px auto;
        }

        @keyframes syncmstr-spin {
          to {
            transform: rotate(360deg);
          }
        }

        .error-alert {
          background: #db3c3c;
          color: #fff;
        }

        .black {
          color: #1f1f1f;
        }

        .changes-info {
          background: #fff;
          border: 1px solid #e9e9eb;
          border-radius: 6px;
          padding: 14px;
        }

        .changes-items {
          align-items: center;
          display: flex;
          gap: 8px;
        }

        .changes-items p {
          margin: 0;
        }

        .syncmstr-diff-header {
          align-items: center;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
        }

        .syncmstr-diff-table {
          border-collapse: collapse;
          width: 100%;
        }

        .syncmstr-diff-table th,
        .syncmstr-diff-table td {
          border-bottom: 1px solid #eee;
          padding: 9px;
          text-align: left;
          vertical-align: top;
        }

        .syncmstr-diff-table th {
          font-weight: 600;
        }

        .syncmstr-link-button {
          background: transparent;
          border: 0;
          color: #2152a3;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
        }

        .syncmstr-datepicker {
          align-items: center;
          display: flex;
          gap: 8px;
        }

        .form-control {
          border: 1px solid #d8d7dd;
          border-radius: 4px;
          padding: 8px;
        }

        .umb-editor-footer {
          background: #fff;
          border-top: 1px solid #e9e9eb;
          bottom: 0;
          left: 0;
          padding: 12px 16px;
          right: 0;
          z-index: 20;
        }

        .umb-editor-footer-content-right {
          display: flex;
          gap: 8px;
          justify-content: flex-end;
        }

        .edit-modal-cancel,
        .btn-main {
          border: 1px solid #d8d7dd;
          border-radius: 4px;
          cursor: pointer;
          padding: 8px 14px;
        }

        .btn-main {
          background: #1b264f;
          border-color: #1b264f;
          color: #fff;
        }

        .syncmstr-modal-backdrop {
          align-items: center;
          background: rgba(0, 0, 0, 0.4);
          bottom: 0;
          display: flex;
          justify-content: center;
          left: 0;
          position: fixed;
          right: 0;
          top: 0;
          z-index: 1000;
        }

        .syncmstr-modal-dialog {
          background: #fff;
          border-radius: 8px;
          max-height: 90vh;
          max-width: 900px;
          overflow: auto;
          width: min(90vw, 900px);
        }

        .syncmstr-modal-header {
          align-items: center;
          border-bottom: 1px solid #eee;
          display: flex;
          justify-content: space-between;
          padding: 16px;
        }

        .syncmstr-modal-body {
          padding: 16px;
        }

        pre {
          background: #f7f7f8;
          border-radius: 4px;
          margin: 0;
          overflow: auto;
          padding: 8px;
        }
      </style>
    `;
  }
}

if (!customElements.get('syncmaster-publish-to')) {
  customElements.define('syncmaster-publish-to', PublishTocontroller);
}

export { PublishTocontroller };
export default PublishTocontroller;
