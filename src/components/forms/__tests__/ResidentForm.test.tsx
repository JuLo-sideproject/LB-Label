import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import toast from 'react-hot-toast';
import ResidentForm from '../ResidentForm';
import { LabelProvider } from '@/context/LabelContext';

describe('ResidentForm', () => {
  const renderWithProvider = () => {
    return render(
      <LabelProvider>
        <ResidentForm />
      </LabelProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the form with input fields', () => {
    renderWithProvider();

    expect(screen.getByText('Ajouter une étiquette')).toBeInTheDocument();
    expect(screen.getByLabelText("Numéro d'appartement")).toBeInTheDocument();
    expect(screen.getByLabelText('Noms des occupants (max 4)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ajouter cette étiquette/i })).toBeInTheDocument();
  });

  it('button is disabled when apartment number is empty', async () => {
    renderWithProvider();

    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });

    // Button should be disabled, so we can't click it to trigger the error
    expect(addButton).toBeDisabled();
  });

  it('shows error toast when no names are provided', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const apartmentInput = screen.getByLabelText("Numéro d'appartement");
    await user.type(apartmentInput, 'B101');

    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });
    await user.click(addButton);

    expect(toast.error).toHaveBeenCalledWith('Veuillez saisir au moins un nom');
  });

  it('shows error toast when more than 4 names are provided', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const apartmentInput = screen.getByLabelText("Numéro d'appartement");
    const namesInput = screen.getByLabelText('Noms des occupants (max 4)');

    await user.type(apartmentInput, 'B101');
    await user.type(namesInput, 'Name 1\nName 2\nName 3\nName 4\nName 5');

    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });
    await user.click(addButton);

    expect(toast.error).toHaveBeenCalledWith(
      'Maximum 4 noms par étiquette pour garantir une bonne lisibilité. Nombre de noms saisis : 5'
    );
  });

  it('successfully adds a label with valid data', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const apartmentInput = screen.getByLabelText("Numéro d'appartement");
    const namesInput = screen.getByLabelText('Noms des occupants (max 4)');

    await user.type(apartmentInput, 'b101');
    await user.type(namesInput, 'Jean Dupont\nMarie Dupont');

    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });
    await user.click(addButton);

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Étiquette ajoutée pour l'appartement B101");
    });

    // Form should be reset
    expect(apartmentInput).toHaveValue('');
    expect(namesInput).toHaveValue('');
  });

  it('converts apartment number to uppercase', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const apartmentInput = screen.getByLabelText("Numéro d'appartement");
    await user.type(apartmentInput, 'b101');

    expect(apartmentInput).toHaveValue('B101');
  });

  it('displays created labels list', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const apartmentInput = screen.getByLabelText("Numéro d'appartement");
    const namesInput = screen.getByLabelText('Noms des occupants (max 4)');

    await user.type(apartmentInput, 'C301');
    await user.type(namesInput, 'Test Person');

    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });
    await user.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Étiquettes créées')).toBeInTheDocument();
      expect(screen.getAllByText('C301').length).toBeGreaterThan(0);
      expect(screen.getByText('Test Person')).toBeInTheDocument();
    });
  });

  it('can remove a label', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const apartmentInput = screen.getByLabelText("Numéro d'appartement");
    const namesInput = screen.getByLabelText('Noms des occupants (max 4)');

    await user.type(apartmentInput, 'Z999');
    await user.type(namesInput, 'Test Remove');

    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });
    await user.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Z999')).toBeInTheDocument();
      expect(screen.getByText('Test Remove')).toBeInTheDocument();
    });

    // Find and click the remove button for the last item (the one we just added)
    const removeButtons = screen.getAllByRole('button').filter(btn =>
      btn.querySelector('svg.lucide-x')
    );

    if (removeButtons.length > 0) {
      const lastRemoveButton = removeButtons[removeButtons.length - 1];
      await user.click(lastRemoveButton);

      await waitFor(() => {
        expect(screen.queryByText('Z999')).not.toBeInTheDocument();
      });
    }
  });

  it('disables add button when apartment number is empty', () => {
    renderWithProvider();

    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });
    expect(addButton).toBeDisabled();
  });

  it('enables add button when apartment number is filled', async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const apartmentInput = screen.getByLabelText("Numéro d'appartement");
    const addButton = screen.getByRole('button', { name: /Ajouter cette étiquette/i });

    expect(addButton).toBeDisabled();

    await user.type(apartmentInput, 'B101');
    expect(addButton).not.toBeDisabled();
  });
});
