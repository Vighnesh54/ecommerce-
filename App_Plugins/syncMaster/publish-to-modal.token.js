import { UmbModalToken } from '@umbraco-cms/backoffice/modal';

export const SYNCMASTER_PUBLISH_TO_MODAL_ALIAS = 'SyncMaster.PublishToModal';

export const SYNCMASTER_PUBLISH_TO_MODAL = new UmbModalToken(
  SYNCMASTER_PUBLISH_TO_MODAL_ALIAS,
  {
    modal: {
      type: 'sidebar',
      size: 'medium'
    }
  }
);
