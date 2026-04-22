import { renderHook, act } from '@testing-library/react'
import { useIsMobile } from './use-mobile'

// Match the value in use-mobile.tsx
const MOBILE_BREAKPOINT = 768

describe('useIsMobile', () => {
  let addEventListenerMock: jest.Mock
  let removeEventListenerMock: jest.Mock

  beforeEach(() => {
    addEventListenerMock = jest.fn()
    removeEventListenerMock = jest.fn()

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(), // Deprecated
        removeListener: jest.fn(), // Deprecated
        addEventListener: addEventListenerMock,
        removeEventListener: removeEventListenerMock,
        dispatchEvent: jest.fn(),
      })),
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should return false when window width is greater than or equal to MOBILE_BREAKPOINT', () => {
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1024 })

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(false)
  })

  it('should return true when window width is less than MOBILE_BREAKPOINT', () => {
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 320 })

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(true)
  })

  it('should update correctly when window is resized', () => {
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1024 })

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(false)

    // Simulate resize event callback
    act(() => {
      Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 320 })
      // Call the listener registered with addEventListener
      const changeHandler = addEventListenerMock.mock.calls[0][1]
      changeHandler()
    })

    expect(result.current).toBe(true)
  })

  it('should clean up the event listener on unmount', () => {
    const { unmount } = renderHook(() => useIsMobile())

    unmount()

    expect(removeEventListenerMock).toHaveBeenCalledTimes(1)
    expect(removeEventListenerMock).toHaveBeenCalledWith('change', expect.any(Function))
  })
})
