import { Collection } from '$rime/config';
import { tabs } from 'rimecms/fields';
import { tabAttributes } from './tab-attributes.ts';

export const Pages = Collection.create('pages', {
	fields: [tabs(tabAttributes)],
	live: true,
	// The demo site has a single route, `/`, which renders the first page.
	$url: () => '/',
	access: {
		read: () => true
	}
});
