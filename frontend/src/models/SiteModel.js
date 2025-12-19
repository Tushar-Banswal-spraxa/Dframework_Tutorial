import { UiModel } from '@durlabh/dframework-ui';

const Site = new UiModel({
    title: 'Site',
    preferenceId: null,
    defaultSort: 'SiteName',
    showHistory: false,
    joinColumn: 'AssociatedUserId', // requried for child grid.
    columns: [
        { field: 'SiteId', width: 70 },
        { field: 'SiteName', label: 'Site Name', width: 130, type: 'string', max: 20 , required: true },
        { field: 'AssociatedUserId', label: null, gridLabel: null }
    ]
});

export default Site;