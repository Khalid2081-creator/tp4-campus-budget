import React, { useRef, useState } from 'react';
import {
  FlatList,
  Keyboard,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
 } from 'react-native';

  type Categorie = 'Cours' | 'Transport' | 'Vie';

 type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
  };

 const BUDGET_INITIAL = 200;

  const depensesInitiales: Depense[] = [
   { id: 1, libelle: 'Cahier', montant: 35, categorie: 'Cours', validee: true },
   { id: 2, libelle: 'Transport', montant: 20, categorie: 'Transport', validee: false },
   { id: 3, libelle: 'Livre', montant: 120, categorie: 'Cours', validee: true },
   { id: 4, libelle: 'Café', montant: 15, categorie: 'Vie', validee: false },
];

     export default function App() {
  
      const [depenses, setDepenses] = useState<Depense[]>(depensesInitiales);
     const [libelle, setLibelle] = useState('');
      const [montant, setMontant] = useState('');
      const [categorie, setCategorie] = useState<Categorie>('Cours');
      const [idEnEdition, setIdEnEdition] = useState<number | null>(null);
      const [filtre, setFiltre] = useState<'Toutes' | 'En attente'>('Toutes');
      const [message, setMessage] = useState('');

 
  const prochainId = useRef(5);

  
  const nombreDepenses = depenses.length;

  const total = depenses.reduce(
    (somme, depense) => somme + depense.montant,
    0
  );

  const montantValide = depenses
    .filter((depense) => depense.validee)
    .reduce((somme, depense) => somme + depense.montant, 0);

  const montantAttente = depenses
    .filter((depense) => !depense.validee)
    .reduce((somme, depense) => somme + depense.montant, 0);

  const budgetRestant = BUDGET_INITIAL - total;


  const validerFormulaire = (): boolean => {
    if (libelle.trim() === '') {
      setMessage('Veuillez saisir un libellé.');
      return false;
    }

    const montantNettoye = montant.trim().replace(',', '.');

    if (montantNettoye === '') {
      setMessage('Veuillez saisir un montant.');
      return false;
    }

   
    if (!/^\d+(\.\d{1,2})?$/.test(montantNettoye)) {
      setMessage('Saisissez un montant valide avec deux décimales maximum.');
      return false;
    }

    const valeur = Number(montantNettoye);

    if (!Number.isFinite(valeur) || valeur <= 0) {
      setMessage('Le montant doit être un nombre positif supérieur à zéro.');
      return false;
    }

    setMessage('');
    return true;
  };


  const enregistrerDepense = () => {
    if (!validerFormulaire()) {
      return;
    }

    const nouveauMontant = Number(montant.trim().replace(',', '.'));

    if (idEnEdition === null) {
      const nouvelleDepense: Depense = {
        id: prochainId.current,
        libelle: libelle.trim(),
        montant: nouveauMontant,
        categorie,
        validee: false,
      };

      setDepenses((anciennesDepenses) => [...anciennesDepenses, nouvelleDepense]);
      prochainId.current += 1;
    } else {
      setDepenses((anciennesDepenses) =>
        anciennesDepenses.map((depense) =>
          depense.id === idEnEdition
     ? {
        ...depense,
      libelle: libelle.trim(),
      montant: nouveauMontant,
       categorie,
        }
            : depense
      )
    );
    }

    reinitialiserFormulaire();
    Keyboard.dismiss();
  };

  const reinitialiserFormulaire = () => {
    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setIdEnEdition(null);
    setMessage('');
  };

  
  const changerStatut = (id: number) => {
    setDepenses((anciennesDepenses) =>
      anciennesDepenses.map((depense) =>
        depense.id === id
          ? { ...depense, validee: !depense.validee }
          : depense
      )
    );
  };

  
  const supprimerDepense = (id: number) => {
    setDepenses((anciennesDepenses) =>
      anciennesDepenses.filter((depense) => depense.id !== id)
    );

    
    if (idEnEdition === id) {
      reinitialiserFormulaire();
    }
  };

 
  const modifierDepense = (depense: Depense) => {
     setLibelle(depense.libelle);
     setMontant(String(depense.montant));
     setCategorie(depense.categorie);
     setIdEnEdition(depense.id);
     setMessage('');
  };

 
  const depensesAffichees =
    filtre === 'Toutes'
      ? depenses
      : depenses.filter((depense) => !depense.validee);

  const renderDepense = ({ item }: { item: Depense }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.expenseTitle}>{item.libelle}</Text>
        <Text style={styles.amount}>{item.montant.toFixed(2)} MAD</Text>
      </View>

      <Text style={styles.details}>
        {item.categorie} | {item.validee ? 'Validée' : 'En attente'}
      </Text>

      <View style={styles.actions}>
        <Pressable
          style={[styles.actionButton, item.validee ? styles.pendingButton : styles.validateButton]}
          onPress={() => changerStatut(item.id)}
        >
          <Text style={styles.actionText}>
            {item.validee ? 'Remettre en attente' : 'Valider'}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.actionButton, styles.editButton]}
          onPress={() => modifierDepense(item)}
        >
          <Text style={styles.actionText}>Modifier</Text>
        </Pressable>

        <Pressable
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => supprimerDepense(item.id)}
        >
          <Text style={styles.actionText}>Supprimer</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.container}
        data={depensesAffichees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderDepense}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>CampusBudget</Text>
            <Text style={styles.subtitle}>Mes dépenses étudiantes</Text>

            <View style={styles.stats}>
              <Text style={styles.statText}>Nombre de dépenses : {nombreDepenses}</Text>
              <Text style={styles.statText}>Total : {total.toFixed(2)} MAD</Text>
              <Text style={styles.statText}>Montant validé : {montantValide.toFixed(2)} MAD</Text>
              <Text style={styles.statText}>Montant en attente : {montantAttente.toFixed(2)} MAD</Text>
              <Text style={[styles.budgetText, budgetRestant < 0 && styles.overBudget]}>
                {budgetRestant >= 0
                  ? `Budget restant : ${budgetRestant.toFixed(2)} MAD`
                  : `Budget dépassé de ${Math.abs(budgetRestant).toFixed(2)} MAD`}
              </Text>
            </View>

            <View style={styles.form}>
              <Text style={styles.sectionTitle}>
                {idEnEdition === null ? 'Ajouter une dépense' : 'Modifier une dépense'}
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Libellé"
                value={libelle}
                onChangeText={setLibelle}
                maxLength={60}
              />

              <TextInput
                style={styles.input}
                placeholder="Montant (MAD)"
                value={montant}
                onChangeText={setMontant}
                keyboardType="decimal-pad"
              />

              <Text style={styles.label}>Catégorie :</Text>
              <View style={styles.categoryRow}>
                {(['Cours', 'Transport', 'Vie'] as Categorie[]).map((choix) => (
                  <Pressable
                    key={choix}
                    style={[
                      styles.categoryButton,
                      categorie === choix && styles.categorySelected,
                    ]}
                    onPress={() => setCategorie(choix)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        categorie === choix && styles.categorySelectedText,
                      ]}
                    >
                      {choix}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {message !== '' && <Text style={styles.error}>{message}</Text>}

              <Pressable style={styles.mainButton} onPress={enregistrerDepense}>
                <Text style={styles.mainButtonText}>
                  {idEnEdition === null ? 'Ajouter' : 'Enregistrer'}
                </Text>
              </Pressable>

              {idEnEdition !== null && (
                <Pressable style={styles.cancelButton} onPress={reinitialiserFormulaire}>
                  <Text style={styles.cancelButtonText}>Annuler la modification</Text>
                </Pressable>
              )}
            </View>

            <View style={styles.filterRow}>
              <Pressable
                style={[styles.filterButton, filtre === 'Toutes' && styles.filterSelected]}
                onPress={() => setFiltre('Toutes')}
              >
                <Text style={[styles.filterText, filtre === 'Toutes' && styles.filterSelectedText]}>
                  Toutes
                </Text>
              </Pressable>

              <Pressable
                style={[styles.filterButton, filtre === 'En attente' && styles.filterSelected]}
                onPress={() => setFiltre('En attente')}
              >
                <Text
                  style={[
                    styles.filterText,
                    filtre === 'En attente' && styles.filterSelectedText,
                  ]}
                >
                  En attente
                </Text>
              </Pressable>
            </View>

            <Text style={styles.sectionTitle}>Liste des dépenses</Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune dépense à afficher.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  list: {
    flex: 1,
  },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 18,
  },
  stats: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statText: {
    fontSize: 15,
    color: '#1E293B',
    marginBottom: 6,
  },
  budgetText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803D',
    marginTop: 4,
  },
  overBudget: {
    color: '#B91C1C',
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  label: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  categoryButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#94A3B8',
    alignItems: 'center',
  },
  categorySelected: {
    backgroundColor: '#1D4ED8',
    borderColor: '#1D4ED8',
  },
  categoryText: {
    color: '#1E293B',
    fontWeight: '600',
  },
  categorySelectedText: {
    color: '#FFFFFF',
  },
  error: {
    color: '#B91C1C',
    marginBottom: 10,
  },
  mainButton: {
    backgroundColor: '#1D4ED8',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  mainButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 11,
    alignItems: 'center',
    marginTop: 6,
  },
  cancelButtonText: {
    color: '#475569',
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    padding: 11,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1D4ED8',
    alignItems: 'center',
  },
  filterSelected: {
    backgroundColor: '#1D4ED8',
  },
  filterText: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
  filterSelectedText: {
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  expenseTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
    flex: 1,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1D4ED8',
  },
  details: {
    color: '#64748B',
    marginTop: 6,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionButton: {
    flexGrow: 1,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 7,
    alignItems: 'center',
  },
  validateButton: {
    backgroundColor: '#15803D',
  },
  pendingButton: {
    backgroundColor: '#64748B',
  },
  editButton: {
    backgroundColor: '#123B78',
  },
  deleteButton: {
    backgroundColor: '#B91C1C',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    padding: 20,
    fontSize: 15,
  },
});