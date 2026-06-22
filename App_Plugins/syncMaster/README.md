# SyncMaster Umbraco 17 publish modal

This folder contains the Umbraco 17 replacement for the old AngularJS
`PublishTocontroller` editor.

## Files

- `umbraco-package.json` registers the backoffice modal extension.
- `publish-to.element.js` contains the Lit/custom-element implementation.
- `publish-to-modal.token.js` exports a modal token that other Umbraco 17
  backoffice extensions can import when opening the modal.

## Opening the modal

Use the modal token from another Umbraco 17 backoffice extension:

```js
import { umbOpenModal } from '@umbraco-cms/backoffice/modal';
import { SYNCMASTER_PUBLISH_TO_MODAL } from '/App_Plugins/syncMaster/publish-to-modal.token.js';

await umbOpenModal(this, SYNCMASTER_PUBLISH_TO_MODAL, {
  data: {
    model: {
      infiniteMode: true,
      metaData: {
        id: contentId,
        type: 'content',
        userEmail: currentUserEmail
      }
    }
  }
});
```

For a bulk publish request, pass the same `model.data` shape used by the old
AngularJS editor:

```js
await umbOpenModal(this, SYNCMASTER_PUBLISH_TO_MODAL, {
  data: {
    model: {
      infiniteMode: true,
      data: [
        { id: contentId, type: 'content', user: currentUserEmail }
      ]
    }
  }
});
```

## API URLs

The component keeps the old endpoint flow and defaults to:

- `/Umbraco/PublishContent/publish/`
- `/Umbraco/PublishContent/ServerConfig/`

If your Umbraco 17 API controller routes differ, pass overrides when opening
the modal:

```js
await umbOpenModal(this, SYNCMASTER_PUBLISH_TO_MODAL, {
  data: {
    model: {
      infiniteMode: true,
      metaData: { id: contentId, type: 'content', userEmail: currentUserEmail },
      apiUrls: {
        publishBaseUrl: '/Umbraco/PublishContent/publish/',
        serverConfigBaseUrl: '/Umbraco/PublishContent/ServerConfig/'
      }
    }
  }
});
```

The component uses the Umbraco backoffice auth context and sends credentials
with each request, replacing AngularJS `$http` and `umbRequestHelper`.
