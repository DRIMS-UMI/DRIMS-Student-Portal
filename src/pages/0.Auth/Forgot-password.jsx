// UMI Forgot Password Page
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import apiRequest from '../../utils/apiRequestUrl'

// Forgot Password Component: students identify themselves by registration number
const Forgotpassword = () => {
  const [result, setResult] = useState(null) // { message, maskedEmail }

  return (
    // Page Container
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      {/* Logo and Title */}
      <img src="/Logo%20main.png" alt="UMI Logo" className="w-56 mb-2" />
      <div className="font-semibold text-[#23408e] mb-8 text-base tracking-wide">UGANDA MANAGEMENT INSTITUTE</div>
      {/* Forgot Password Form Card */}
      <div className="bg-white rounded-2xl shadow-md p-10 w-full max-w-[420px]">
        <h2 className="text-center mb-3 text-2xl font-bold">Reset Password</h2>

        {result ? (
          <div className="text-center">
            <p className="text-gray-700 mb-3">{result.message}</p>
            {result.maskedEmail && (
              <p className="text-gray-700 mb-3">
                Check <span className="font-semibold">{result.maskedEmail}</span>, including the spam folder. The link expires in 30 minutes.
              </p>
            )}
            <p className="text-sm text-gray-500 mb-6">
              No longer use that email? Open the support chat at the bottom right and we&apos;ll help you.
            </p>
            <Link to="/login" className="text-[#23408e] font-medium hover:underline">Back to sign in</Link>
          </div>
        ) : (
          <>
            <div className="text-center text-gray-600 text-base mb-6">
              Enter your registration number and we&apos;ll email a reset link to the address on your account.
            </div>
            {/* Formik Forgot Password Form */}
            <Formik
              initialValues={{ registrationNumber: '' }}
              validationSchema={Yup.object({
                registrationNumber: Yup.string().trim().required('Enter your registration number'),
              })}
              onSubmit={async (values, { setSubmitting, setStatus }) => {
                setStatus(null)
                try {
                  const response = await apiRequest.post('/student/request-password-reset', {
                    registrationNumber: values.registrationNumber.trim(),
                  })
                  setResult(response.data)
                } catch (error) {
                  setStatus(error?.response?.data?.message || 'Something went wrong. Please try again.')
                } finally {
                  setSubmitting(false)
                }
              }}
            >
              {({ isSubmitting, status }) => (
                <Form>
                  {/* Registration Number Field */}
                  <div className="mb-4">
                    <label htmlFor="registrationNumber" className="block text-sm font-medium text-gray-700 mb-1">
                      Registration number
                    </label>
                    <Field
                      id="registrationNumber"
                      name="registrationNumber"
                      type="text"
                      autoComplete="username"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#23408e]"
                    />
                    <div className="text-red-500 text-xs mt-1 min-h-[18px]">
                      <ErrorMessage name="registrationNumber" />
                    </div>
                  </div>
                  {status && <div className="text-red-600 text-sm mb-3">{status}</div>}
                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#23408e] text-white rounded-md py-2 text-lg font-medium hover:bg-[#1a2e5c] transition-colors disabled:opacity-60"
                  >
                    {isSubmitting ? 'Sending...' : 'Send reset link'}
                  </button>
                  <div className="text-center mt-5">
                    <Link to="/login" className="text-[#23408e] text-sm font-medium hover:underline">Back to sign in</Link>
                  </div>
                </Form>
              )}
            </Formik>
          </>
        )}
      </div>
    </div>
  )
}

export default Forgotpassword
