import { renderHook, act } from '@testing-library/react';
import { LabelProvider, useLabelContext } from '../LabelContext';
import { ReactNode } from 'react';

describe('LabelContext', () => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <LabelProvider>{children}</LabelProvider>
  );

  it('provides initial demo labels', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    expect(result.current.labels).toHaveLength(8);
    expect(result.current.labels[0].apartment.number).toBe('B101');
  });

  it('adds a new label', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    const initialLength = result.current.labels.length;

    act(() => {
      result.current.addLabel('B301', 'John Doe\nJane Doe');
    });

    expect(result.current.labels).toHaveLength(initialLength + 1);

    const newLabel = result.current.labels[result.current.labels.length - 1];
    expect(newLabel.apartment.number).toBe('B301');
    expect(newLabel.residents).toHaveLength(2);
    expect(newLabel.residents[0].name).toBe('John Doe');
    expect(newLabel.residents[1].name).toBe('Jane Doe');
  });

  it('generates unique IDs for labels', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.addLabel('B301', 'John Doe');
      result.current.addLabel('B302', 'Jane Doe');
    });

    const ids = result.current.labels.map(label => label.id);
    const uniqueIds = new Set(ids);

    expect(uniqueIds.size).toBe(ids.length);
  });

  it('removes a label by index', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    const initialLength = result.current.labels.length;
    const firstLabelId = result.current.labels[0].id;

    act(() => {
      result.current.removeLabel(0);
    });

    expect(result.current.labels).toHaveLength(initialLength - 1);
    expect(result.current.labels.find(l => l.id === firstLabelId)).toBeUndefined();
  });

  it('resets all labels', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.reset();
    });

    expect(result.current.labels).toHaveLength(0);
  });

  it('trims whitespace from resident names', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.addLabel('B301', '  John Doe  \n  Jane Doe  ');
    });

    const newLabel = result.current.labels[result.current.labels.length - 1];
    expect(newLabel.residents[0].name).toBe('John Doe');
    expect(newLabel.residents[1].name).toBe('Jane Doe');
  });

  it('filters out empty lines when adding residents', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.addLabel('B301', 'John Doe\n\n\nJane Doe\n');
    });

    const newLabel = result.current.labels[result.current.labels.length - 1];
    expect(newLabel.residents).toHaveLength(2);
  });

  it('assigns correct order to residents', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.addLabel('B301', 'First\nSecond\nThird');
    });

    const newLabel = result.current.labels[result.current.labels.length - 1];
    expect(newLabel.residents[0].order).toBe(0);
    expect(newLabel.residents[1].order).toBe(1);
    expect(newLabel.residents[2].order).toBe(2);
  });

  it('creates label with timestamp', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    const beforeTime = new Date().toISOString();

    act(() => {
      result.current.addLabel('B301', 'John Doe');
    });

    const afterTime = new Date().toISOString();

    const newLabel = result.current.labels[result.current.labels.length - 1];
    expect(newLabel.createdAt).toBeDefined();
    expect(newLabel.createdAt >= beforeTime).toBe(true);
    expect(newLabel.createdAt <= afterTime).toBe(true);
  });

  it('creates label with correct version', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.addLabel('B301', 'John Doe');
    });

    const newLabel = result.current.labels[result.current.labels.length - 1];
    expect(newLabel.version).toBe('1.0');
  });

  it('throws error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useLabelContext());
    }).toThrow('useLabelContext must be used within a LabelProvider');

    consoleError.mockRestore();
  });

  it('handles loadFromURL with invalid data', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    let success: boolean = false;

    act(() => {
      success = result.current.loadFromURL('invalid-base64-data');
    });

    expect(success).toBe(false);
  });
});
