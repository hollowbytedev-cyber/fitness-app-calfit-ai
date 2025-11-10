import { useTheme, useThemedStyle } from "@/theme";
import { mapBooleanOptions } from "@/utils/mapUtils";
import { CustomView } from "../custom-view/CustomView";
import { ControlledMultiSelectCheckboxGroup } from "../form-wrappers/ControlledMultiSelectCheckboxGroup";
import { ControlledSingleSelectCheckboxGroup } from "../form-wrappers/ControlledSingleSelectCheckboxGroup";
import ControlledTextInput from "../form-wrappers/ControlledTextInput";
import { InputTitle } from "../input-title/InputTitle";
import { styleProvider } from "./RenderQustions.styles";

export const RenderQuestion = ({ question, watch, disabled }: any) => {
  const watchedValue = watch(question.id);
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  return (
    <CustomView style={{ marginVertical: 10 }}>
      {(question.type === "text" || question.type === "number") && (
        <ControlledTextInput
          editable={!disabled}
          title={question?.label}
          name={question?.id}
          placeholder={question?.placeholder}
          keyboardType={question?.type === "text" ? "default" : "numeric"}
          required={!!question?.required}
          titleStyle={styles?.title}
          inputWrapperStyle={styles.inputContainer}
          // placeholderColor={theme.pallet.white}
          // inputStyle={styles.input}
          isOnChangeString={true}
        />
      )}

      {question.type === "multiselect" && (
        <>
          <InputTitle
            title={question?.label}
            style={[styles.title, styles.marginBottom]}
          />
          <ControlledMultiSelectCheckboxGroup
            name={question?.id}
            data={mapBooleanOptions(question?.options, 2)}
          />
        </>
      )}

      {question.type === "singleselect" && (
        <>
          <InputTitle
            title={question?.label}
            style={[styles.title, styles.marginBottom]}
            required={question.required}
          />
          <ControlledSingleSelectCheckboxGroup
            disabled={disabled}
            name={question?.id}
            data={mapBooleanOptions(question?.options, 2) ?? []}
          />
        </>
      )}
      {question.conditional_followup &&
        watchedValue === question.conditional_followup.trigger_value && (
          <RenderQuestion
            question={{
              ...question.conditional_followup.question,
              id: `${question.id}_followup`,
            }}
            watch={watch}
          />
        )}
    </CustomView>
  );
};
