export const MOUNT_ALL = 'tvs-mount-all'
let mountAll = false

export const shouldMountAll = () => mountAll

/** Called before scrolling to a section: everything lazy appears now (and for sections that mount later). */
export function requestMountAll() {
  mountAll = true
  window.dispatchEvent(new Event(MOUNT_ALL))
}
