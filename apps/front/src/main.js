import { mount } from 'svelte'
import coursesList from 'src/views/courses-list.svelte'

const app = mount(coursesList, {
    target: document.getElementById('app'),
})

export default app